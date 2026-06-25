"use server";

import { and, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { soal, section, pengerjaanSection, jawaban } from "@/db/schema";
import { requireSiswa } from "@/lib/auth/siswa";
import { isSectionExpired, finishSection, getNextSectionId } from "@/lib/quiz/attempt";
import { autosaveSchema, sectionActionSchema } from "@/lib/validation/attempt";

export type AttemptActionState = { error?: string };

export async function autosaveJawabanAction(
  _prevState: AttemptActionState,
  formData: FormData
): Promise<AttemptActionState> {
  const { siswaId } = await requireSiswa();

  const parsed = autosaveSchema.safeParse({
    soalId: formData.get("soalId"),
    value: formData.get("value"),
    reason: formData.get("reason") || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const { soalId, value, reason } = parsed.data;

  const [soalRow] = await db.select().from(soal).where(eq(soal.id, soalId)).limit(1);
  if (!soalRow) return { error: "Question not found" };

  const [sectionRow] = await db
    .select()
    .from(section)
    .where(eq(section.id, soalRow.sectionId))
    .limit(1);
  if (!sectionRow) return { error: "Section not found" };

  const [progress] = await db
    .select()
    .from(pengerjaanSection)
    .where(
      and(eq(pengerjaanSection.siswaId, siswaId), eq(pengerjaanSection.sectionId, sectionRow.id))
    )
    .limit(1);

  if (!progress || progress.status !== "berlangsung") {
    return { error: "Section is locked or already submitted" };
  }

  if (progress.startedAt && isSectionExpired(progress.startedAt, sectionRow.durasiMenit)) {
    await finishSection(siswaId, sectionRow.id);
    return { error: "Time is up — this section has been submitted automatically" };
  }

  const isiJawaban =
    sectionRow.tipeSection === "opsi_beralasan" ? { pilihan: value, alasan: reason ?? "" } : value;

  const isAutoGraded = sectionRow.tipeSection === "pilgan" && sectionRow.modeKoreksi === "otomatis";
  const skorOtomatis = isAutoGraded
    ? (value === soalRow.kunciJawaban ? Number(soalRow.bobotSkor) : 0).toFixed(2)
    : null;

  await db
    .insert(jawaban)
    .values({ siswaId, soalId, isiJawaban, skorOtomatis, updatedAt: new Date() })
    .onConflictDoUpdate({
      target: [jawaban.siswaId, jawaban.soalId],
      set: { isiJawaban, skorOtomatis, updatedAt: new Date() },
    });

  return {};
}

export async function submitSectionAction(
  _prevState: AttemptActionState,
  formData: FormData
): Promise<AttemptActionState> {
  const { siswaId } = await requireSiswa();

  const parsed = sectionActionSchema.safeParse({ sectionId: formData.get("sectionId") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const { sectionId } = parsed.data;

  const [sectionRow] = await db.select().from(section).where(eq(section.id, sectionId)).limit(1);
  if (!sectionRow) return { error: "Section not found" };

  await finishSection(siswaId, sectionId);

  const nextId = await getNextSectionId(sectionRow.kuisId, sectionRow.urutan);
  redirect(nextId ? `/quiz/section/${nextId}` : "/dashboard");
}
