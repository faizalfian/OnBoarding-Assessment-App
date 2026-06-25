import "server-only";
import { and, asc, eq, inArray } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { kuis, section, soal, jawaban, pengerjaanSection } from "@/db/schema";

export type SectionStatus = "locked" | "belum_mulai" | "berlangsung" | "selesai";

export type SectionWithStatus = typeof section.$inferSelect & {
  status: SectionStatus;
  startedAt: Date | null;
};

export function isSectionExpired(startedAt: Date, durasiMenit: number | null): boolean {
  if (!durasiMenit) return false;
  const deadline = startedAt.getTime() + durasiMenit * 60_000;
  return Date.now() > deadline;
}

export async function getSectionsWithStatus(
  kuisId: number,
  siswaId: number
): Promise<SectionWithStatus[]> {
  const sections = await db
    .select()
    .from(section)
    .where(eq(section.kuisId, kuisId))
    .orderBy(asc(section.urutan));

  const progress = await db
    .select()
    .from(pengerjaanSection)
    .where(eq(pengerjaanSection.siswaId, siswaId));

  const progressBySectionId = new Map(progress.map((p) => [p.sectionId, p]));

  let previousDone = true; // first section is always unlocked once the quiz is active
  return sections.map((s) => {
    const p = progressBySectionId.get(s.id);
    const status: SectionStatus = previousDone ? p?.status ?? "belum_mulai" : "locked";
    previousDone = p?.status === "selesai";
    return { ...s, status, startedAt: p?.startedAt ?? null };
  });
}

async function finishSection(siswaId: number, sectionId: number) {
  const now = new Date();
  await db
    .update(pengerjaanSection)
    .set({ status: "selesai", finishedAt: now })
    .where(and(eq(pengerjaanSection.siswaId, siswaId), eq(pengerjaanSection.sectionId, sectionId)));

  const soalRows = await db.select({ id: soal.id }).from(soal).where(eq(soal.sectionId, sectionId));
  const soalIds = soalRows.map((r) => r.id);
  if (soalIds.length > 0) {
    await db
      .update(jawaban)
      .set({ submittedAt: now })
      .where(and(eq(jawaban.siswaId, siswaId), inArray(jawaban.soalId, soalIds)));
  }
}

export type SectionAttemptState = {
  startedAt: Date;
  section: typeof section.$inferSelect;
  status: "berlangsung" | "selesai";
};

/**
 * Server-side gate for a section page: redirects away if the quiz isn't active,
 * the section is locked, or it just expired. Never trusts client-supplied timing.
 */
export async function ensureSectionStarted(
  sectionId: number,
  siswaId: number
): Promise<SectionAttemptState> {
  const [target] = await db.select().from(section).where(eq(section.id, sectionId)).limit(1);
  if (!target) redirect("/dashboard");

  const [kuisRow] = await db.select().from(kuis).where(eq(kuis.id, target.kuisId)).limit(1);
  if (!kuisRow?.isActive) redirect("/dashboard");

  const sections = await getSectionsWithStatus(target.kuisId, siswaId);
  const current = sections.find((s) => s.id === sectionId);
  if (!current || current.status === "locked") redirect("/dashboard");

  if (current.status === "selesai") {
    return { startedAt: current.startedAt!, section: target, status: "selesai" };
  }

  let startedAt = current.startedAt;
  if (!startedAt) {
    startedAt = new Date();
    await db
      .insert(pengerjaanSection)
      .values({ siswaId, sectionId, status: "berlangsung", startedAt })
      .onConflictDoNothing();
    const [created] = await db
      .select()
      .from(pengerjaanSection)
      .where(and(eq(pengerjaanSection.siswaId, siswaId), eq(pengerjaanSection.sectionId, sectionId)))
      .limit(1);
    startedAt = created!.startedAt!;
  }

  if (isSectionExpired(startedAt, target.durasiMenit)) {
    await finishSection(siswaId, sectionId);
    const next = sections.find((s) => s.urutan === current.urutan + 1);
    redirect(next ? `/quiz/section/${next.id}` : "/dashboard");
  }

  return { startedAt, section: target, status: "berlangsung" };
}

export async function getNextSectionId(kuisId: number, currentUrutan: number): Promise<number | null> {
  const [next] = await db
    .select({ id: section.id })
    .from(section)
    .where(and(eq(section.kuisId, kuisId), eq(section.urutan, currentUrutan + 1)))
    .limit(1);
  return next?.id ?? null;
}

export { finishSection };
