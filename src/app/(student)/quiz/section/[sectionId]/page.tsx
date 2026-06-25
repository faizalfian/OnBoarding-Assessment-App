import Link from "next/link";
import { and, asc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { soal, jawaban } from "@/db/schema";
import { requireSiswa } from "@/lib/auth/siswa";
import { ensureSectionStarted } from "@/lib/quiz/attempt";
import { buttonVariants } from "@/components/ui/button";
import { PilihanGandaForm } from "./pilihan-ganda-form";
import { EssaiForm } from "./essai-form";
import { OpsiBeralasanForm } from "./opsi-beralasan-form";
import { TugasFisikForm } from "./tugas-fisik-form";
import { SectionTimer } from "./section-timer";

export default async function QuizSectionPage({
  params,
}: {
  params: Promise<{ sectionId: string }>;
}) {
  const { siswaId } = await requireSiswa();
  const { sectionId } = await params;
  const sectionIdNum = Number(sectionId);

  const attempt = await ensureSectionStarted(sectionIdNum, siswaId);
  const { section, status, startedAt } = attempt;

  const soalRows = await db
    .select()
    .from(soal)
    .where(eq(soal.sectionId, sectionIdNum))
    .orderBy(asc(soal.urutan));

  const soalIds = soalRows.map((s) => s.id);
  const answers =
    soalIds.length > 0
      ? await db
          .select()
          .from(jawaban)
          .where(and(eq(jawaban.siswaId, siswaId), inArray(jawaban.soalId, soalIds)))
      : [];
  const answersBySoalId = new Map(answers.map((a) => [a.soalId, a]));

  if (status === "selesai") {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-xl font-semibold">{section.judul} — already submitted</h1>
        <Link href="/dashboard" className={buttonVariants()}>
          Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-6">
      <h1 className="text-2xl font-semibold">{section.judul}</h1>

      <SectionTimer
        sectionId={sectionIdNum}
        startedAt={startedAt.toISOString()}
        durasiMenit={section.durasiMenit}
      />

      {soalRows.map((q) => {
        const existing = answersBySoalId.get(q.id);

        if (section.tipeSection === "pilgan" || section.tipeSection === "klasifikasi") {
          return (
            <PilihanGandaForm
              key={q.id}
              soal={q}
              initialValue={typeof existing?.isiJawaban === "string" ? existing.isiJawaban : undefined}
            />
          );
        }

        if (section.tipeSection === "essai") {
          return (
            <EssaiForm
              key={q.id}
              soal={q}
              initialValue={typeof existing?.isiJawaban === "string" ? existing.isiJawaban : undefined}
            />
          );
        }

        if (section.tipeSection === "opsi_beralasan") {
          const initial =
            existing?.isiJawaban && typeof existing.isiJawaban === "object"
              ? (existing.isiJawaban as { pilihan: string; alasan: string })
              : undefined;
          return <OpsiBeralasanForm key={q.id} soal={q} initialValue={initial} />;
        }

        return (
          <TugasFisikForm
            key={q.id}
            soal={q}
            sectionId={sectionIdNum}
            alreadyConfirmed={existing?.isiJawaban === "TERKONFIRMASI_SUBMIT"}
          />
        );
      })}
    </div>
  );
}
