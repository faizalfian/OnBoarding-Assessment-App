import Link from "next/link";
import { and, asc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { cn } from "@/lib/utils";
import { soal, jawaban } from "@/db/schema";
import { requireSiswa } from "@/lib/auth/siswa";
import { ensureSectionStarted } from "@/lib/quiz/attempt";
import { buttonVariants } from "@/components/ui/button";
import { PilihanGandaForm } from "./pilihan-ganda-form";
import { EssaiForm } from "./essai-form";
import { OpsiBeralasanForm } from "./opsi-beralasan-form";
import { TugasFisikForm } from "./tugas-fisik-form";
import { LikertForm } from "./likert-form";
import { SectionTimer } from "./section-timer";
import { QuizProgressProvider } from "./quiz-progress-context";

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
        <h1 className="text-xl font-semibold">{section.judul} — sudah dikirim</h1>
        <Link href="/dashboard" className={buttonVariants()}>
          Kembali ke dashboard
        </Link>
      </div>
    );
  }

  const isTugasFisik = section.tipeSection === "tugas_fisik";
  const initialAnsweredIds = soalRows
    .filter((q) => answersBySoalId.has(q.id))
    .map((q) => q.id);

  return (
    <QuizProgressProvider total={soalRows.length} initialAnsweredIds={initialAnsweredIds}>
      <div
        className={cn(
          "mx-auto flex min-h-full w-full max-w-2xl flex-col gap-4 p-6",
          !isTugasFisik && "pb-24"
        )}
      >
        <h1 className="text-2xl font-semibold">{section.judul}</h1>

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

          if (section.tipeSection === "likert") {
            return (
              <LikertForm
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
                soal={{ id: q.id, pertanyaan: q.pertanyaan, petunjuk: q.petunjuk, opsiJawaban: q.opsiJawaban }}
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

        {!isTugasFisik && (
          <SectionTimer
            sectionId={sectionIdNum}
            deadlineTs={
              section.durasiMenit ? startedAt.getTime() + section.durasiMenit * 60_000 : null
            }
            durasiMenit={section.durasiMenit}
          />
        )}
      </div>
    </QuizProgressProvider>
  );
}
