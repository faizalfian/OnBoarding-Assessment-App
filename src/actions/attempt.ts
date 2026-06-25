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
    return { error: parsed.error.issues[0]?.message ?? "Input tidak valid" };
  }
  const { soalId, value, reason } = parsed.data;

  const [soalRow] = await db.select().from(soal).where(eq(soal.id, soalId)).limit(1);
  if (!soalRow) return { error: "Pertanyaan tidak ditemukan" };

  const [sectionRow] = await db
    .select()
    .from(section)
    .where(eq(section.id, soalRow.sectionId))
    .limit(1);
  if (!sectionRow) return { error: "Section tidak ditemukan" };

  const [progress] = await db
    .select()
    .from(pengerjaanSection)
    .where(
      and(eq(pengerjaanSection.siswaId, siswaId), eq(pengerjaanSection.sectionId, sectionRow.id))
    )
    .limit(1);

  if (!progress || progress.status !== "berlangsung") {
    return { error: "Section terkunci atau sudah dikirim" };
  }

  if (progress.startedAt && isSectionExpired(progress.startedAt, sectionRow.durasiMenit)) {
    await finishSection(siswaId, sectionRow.id);
    return { error: "Waktu habis — section ini telah dikirim otomatis" };
  }

  const isiJawaban =
    sectionRow.tipeSection === "opsi_beralasan" ? { pilihan: value, alasan: reason ?? "" } : value;

  let skorOtomatis: string | null = null;
  if (sectionRow.modeKoreksi === "otomatis") {
    if (sectionRow.tipeSection === "pilgan") {
      skorOtomatis = (value === soalRow.kunciJawaban ? Number(soalRow.bobotSkor) : 0).toFixed(2);
    } else if (sectionRow.tipeSection === "likert") {
      skorOtomatis = (Number(soalRow.bobotSkor) * Number(value)).toFixed(2);
    } else if (sectionRow.tipeSection === "essai" && soalRow.kunciJawaban !== null && Array.isArray(soalRow.opsiJawaban)) {
      const answerType = soalRow.opsiJawaban[0];
      if (answerType === "number") {
        skorOtomatis = (Number(value) === Number(soalRow.kunciJawaban) ? Number(soalRow.bobotSkor) : 0).toFixed(2);
      } else if (answerType === "short_text") {
        skorOtomatis = (value.trim().toLowerCase() === soalRow.kunciJawaban.trim().toLowerCase() ? Number(soalRow.bobotSkor) : 0).toFixed(2);
      }
    }
  }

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
    return { error: parsed.error.issues[0]?.message ?? "Input tidak valid" };
  }
  const { sectionId } = parsed.data;

  const [sectionRow] = await db.select().from(section).where(eq(section.id, sectionId)).limit(1);
  if (!sectionRow) return { error: "Section tidak ditemukan" };

  await finishSection(siswaId, sectionId);

  const nextId = await getNextSectionId(sectionRow.kuisId, sectionRow.urutan);
  redirect(nextId ? `/quiz/section/${nextId}` : "/dashboard");
}
