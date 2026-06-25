"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { kuis, section, soal } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { kuisSchema, sectionSchema, soalSchema } from "@/lib/validation/quiz";

export type QuizActionState = { error?: string };

async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }
  return session;
}

function parseOpsiJawaban(raw: string | undefined): string[] | null {
  if (!raw) return null;
  const lines = raw
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  return lines.length > 0 ? lines : null;
}

// ---------- kuis ----------

export async function createKuisAction(
  _prevState: QuizActionState,
  formData: FormData
): Promise<QuizActionState> {
  await requireAdmin();

  const parsed = kuisSchema.safeParse({
    judul: formData.get("judul"),
    deskripsi: formData.get("deskripsi") || undefined,
    isActive: formData.get("isActive"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const { judul, deskripsi, isActive } = parsed.data;

  if (isActive) {
    await db.transaction(async (tx) => {
      await tx.update(kuis).set({ isActive: false });
      await tx.insert(kuis).values({ judul, deskripsi, isActive: true });
    });
  } else {
    await db.insert(kuis).values({ judul, deskripsi, isActive: false });
  }

  redirect("/admin/kuis");
}

export async function updateKuisAction(
  _prevState: QuizActionState,
  formData: FormData
): Promise<QuizActionState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const parsed = kuisSchema.safeParse({
    judul: formData.get("judul"),
    deskripsi: formData.get("deskripsi") || undefined,
    isActive: formData.get("isActive"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const { judul, deskripsi, isActive } = parsed.data;

  if (isActive) {
    await db.transaction(async (tx) => {
      await tx.update(kuis).set({ isActive: false });
      await tx.update(kuis).set({ judul, deskripsi, isActive: true }).where(eq(kuis.id, id));
    });
  } else {
    await db.update(kuis).set({ judul, deskripsi, isActive: false }).where(eq(kuis.id, id));
  }

  redirect("/admin/kuis");
}

export async function deleteKuisAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  await db.delete(kuis).where(eq(kuis.id, id));
  redirect("/admin/kuis");
}

// ---------- section ----------

export async function createSectionAction(
  _prevState: QuizActionState,
  formData: FormData
): Promise<QuizActionState> {
  await requireAdmin();

  const parsed = sectionSchema.safeParse({
    kuisId: formData.get("kuisId"),
    judul: formData.get("judul"),
    urutan: formData.get("urutan"),
    tipeSection: formData.get("tipeSection"),
    modeKoreksi: formData.get("modeKoreksi"),
    durasiMenit: formData.get("durasiMenit") || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  await db.insert(section).values(parsed.data);
  redirect(`/admin/kuis/${parsed.data.kuisId}/sections`);
}

export async function updateSectionAction(
  _prevState: QuizActionState,
  formData: FormData
): Promise<QuizActionState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const parsed = sectionSchema.safeParse({
    kuisId: formData.get("kuisId"),
    judul: formData.get("judul"),
    urutan: formData.get("urutan"),
    tipeSection: formData.get("tipeSection"),
    modeKoreksi: formData.get("modeKoreksi"),
    durasiMenit: formData.get("durasiMenit") || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  await db.update(section).set(parsed.data).where(eq(section.id, id));
  redirect(`/admin/kuis/${parsed.data.kuisId}/sections`);
}

export async function deleteSectionAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const kuisId = Number(formData.get("kuisId"));
  await db.delete(section).where(eq(section.id, id));
  redirect(`/admin/kuis/${kuisId}/sections`);
}

// ---------- soal ----------
// kuisId is read directly from FormData (not part of soalSchema) purely to build the
// redirect path back to the right nested list — soal itself has no kuisId column.

export async function createSoalAction(
  _prevState: QuizActionState,
  formData: FormData
): Promise<QuizActionState> {
  await requireAdmin();

  const kuisId = Number(formData.get("kuisId"));
  const parsed = soalSchema.safeParse({
    sectionId: formData.get("sectionId"),
    urutan: formData.get("urutan"),
    pertanyaan: formData.get("pertanyaan"),
    opsiJawaban: formData.get("opsiJawaban") || undefined,
    kunciJawaban: formData.get("kunciJawaban") || undefined,
    bobotSkor: formData.get("bobotSkor") || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const { sectionId, urutan, pertanyaan, opsiJawaban, kunciJawaban, bobotSkor } = parsed.data;

  await db.insert(soal).values({
    sectionId,
    urutan,
    pertanyaan,
    opsiJawaban: parseOpsiJawaban(opsiJawaban),
    kunciJawaban: kunciJawaban ?? null,
    bobotSkor: String(bobotSkor),
  });

  redirect(`/admin/kuis/${kuisId}/sections/${sectionId}/soal`);
}

export async function updateSoalAction(
  _prevState: QuizActionState,
  formData: FormData
): Promise<QuizActionState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const kuisId = Number(formData.get("kuisId"));
  const parsed = soalSchema.safeParse({
    sectionId: formData.get("sectionId"),
    urutan: formData.get("urutan"),
    pertanyaan: formData.get("pertanyaan"),
    opsiJawaban: formData.get("opsiJawaban") || undefined,
    kunciJawaban: formData.get("kunciJawaban") || undefined,
    bobotSkor: formData.get("bobotSkor") || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const { sectionId, urutan, pertanyaan, opsiJawaban, kunciJawaban, bobotSkor } = parsed.data;

  await db
    .update(soal)
    .set({
      sectionId,
      urutan,
      pertanyaan,
      opsiJawaban: parseOpsiJawaban(opsiJawaban),
      kunciJawaban: kunciJawaban ?? null,
      bobotSkor: String(bobotSkor),
    })
    .where(eq(soal.id, id));

  redirect(`/admin/kuis/${kuisId}/sections/${sectionId}/soal`);
}

export async function deleteSoalAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const kuisId = Number(formData.get("kuisId"));
  const sectionId = Number(formData.get("sectionId"));
  await db.delete(soal).where(eq(soal.id, id));
  redirect(`/admin/kuis/${kuisId}/sections/${sectionId}/soal`);
}
