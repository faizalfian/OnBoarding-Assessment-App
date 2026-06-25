import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { section, soal } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { Button, buttonVariants } from "@/components/ui/button";
import { deleteSoalAction } from "@/actions/quiz";

export default async function SoalListPage({
  params,
}: {
  params: Promise<{ kuisId: string; sectionId: string }>;
}) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const { kuisId, sectionId } = await params;
  const kuisIdNum = Number(kuisId);
  const sectionIdNum = Number(sectionId);

  const [sectionRow] = await db.select().from(section).where(eq(section.id, sectionIdNum)).limit(1);
  if (!sectionRow) notFound();

  const soalRows = await db
    .select()
    .from(soal)
    .where(eq(soal.sectionId, sectionIdNum))
    .orderBy(asc(soal.urutan));

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href={`/admin/kuis/${kuisIdNum}/sections`}
            className="text-sm text-muted-foreground hover:underline"
          >
            &larr; Sections
          </Link>
          <h1 className="text-2xl font-semibold">Pertanyaan — {sectionRow.judul}</h1>
        </div>
        <Link
          href={`/admin/kuis/${kuisIdNum}/sections/${sectionIdNum}/soal/new`}
          className={buttonVariants()}
        >
          + Pertanyaan baru
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {soalRows.length === 0 && <p className="text-muted-foreground">Belum ada pertanyaan.</p>}
        {soalRows.map((q) => (
          <div
            key={q.id}
            className="flex items-center justify-between rounded-lg border border-border p-4"
          >
            <div>
              <span className="font-medium">
                {q.urutan}. {q.pertanyaan}
              </span>
              <p className="text-sm text-muted-foreground">Bobot: {q.bobotSkor}</p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/admin/kuis/${kuisIdNum}/sections/${sectionIdNum}/soal/${q.id}/edit`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Edit
              </Link>
              <form action={deleteSoalAction}>
                <input type="hidden" name="id" value={q.id} />
                <input type="hidden" name="kuisId" value={kuisIdNum} />
                <input type="hidden" name="sectionId" value={sectionIdNum} />
                <Button variant="destructive" size="sm" type="submit">
                  Hapus
                </Button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
