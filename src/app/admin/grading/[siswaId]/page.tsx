import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { jawaban, soal, section, siswa, penilaianManual } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { GradeForm } from "./grade-form";

const GRADABLE_TYPES = ["essai", "opsi_beralasan"] as const;

export default async function GradingDetailPage({
  params,
}: {
  params: Promise<{ siswaId: string }>;
}) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const { siswaId } = await params;
  const siswaIdNum = Number(siswaId);

  const [siswaRow] = await db.select().from(siswa).where(eq(siswa.id, siswaIdNum)).limit(1);
  if (!siswaRow) notFound();

  const rows = await db
    .select({
      jawabanId: jawaban.id,
      isiJawaban: jawaban.isiJawaban,
      pertanyaan: soal.pertanyaan,
      tipeSection: section.tipeSection,
      skorManual: penilaianManual.skorManual,
      labelOrientasi: penilaianManual.labelOrientasi,
      catatan: penilaianManual.catatan,
    })
    .from(jawaban)
    .innerJoin(soal, eq(jawaban.soalId, soal.id))
    .innerJoin(section, eq(soal.sectionId, section.id))
    .leftJoin(penilaianManual, eq(penilaianManual.jawabanId, jawaban.id))
    .where(eq(jawaban.siswaId, siswaIdNum));

  const gradable = rows.filter((r) =>
    (GRADABLE_TYPES as readonly string[]).includes(r.tipeSection)
  );

  return (
    <div className="p-6">
      <Link href="/admin/grading" className="text-sm text-muted-foreground hover:underline">
        &larr; Semua siswa
      </Link>
      <h1 className="text-2xl font-semibold">{siswaRow.namaLengkap}</h1>

      <div className="mt-6 flex flex-col gap-4">
        {gradable.length === 0 && (
          <p className="text-muted-foreground">Belum ada jawaban essai/opsi beralasan.</p>
        )}
        {gradable.map((r) => {
          const answer =
            r.tipeSection === "essai"
              ? { kind: "essai" as const, text: typeof r.isiJawaban === "string" ? r.isiJawaban : "" }
              : {
                  kind: "opsi_beralasan" as const,
                  pilihan:
                    r.isiJawaban && typeof r.isiJawaban === "object" && "pilihan" in r.isiJawaban
                      ? String((r.isiJawaban as { pilihan: unknown }).pilihan)
                      : "",
                  alasan:
                    r.isiJawaban && typeof r.isiJawaban === "object" && "alasan" in r.isiJawaban
                      ? String((r.isiJawaban as { alasan: unknown }).alasan)
                      : "",
                };

          return (
            <GradeForm
              key={r.jawabanId}
              jawabanId={r.jawabanId}
              siswaId={siswaIdNum}
              pertanyaan={r.pertanyaan}
              answer={answer}
              existingGrade={
                r.skorManual !== null || r.labelOrientasi !== null
                  ? {
                      skorManual: r.skorManual,
                      labelOrientasi: r.labelOrientasi,
                      catatan: r.catatan,
                    }
                  : undefined
              }
            />
          );
        })}
      </div>
    </div>
  );
}
