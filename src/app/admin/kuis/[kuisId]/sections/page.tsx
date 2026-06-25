import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { kuis, section } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { Button, buttonVariants } from "@/components/ui/button";
import { deleteSectionAction } from "@/actions/quiz";

export default async function SectionListPage({
  params,
}: {
  params: Promise<{ kuisId: string }>;
}) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const { kuisId } = await params;
  const kuisIdNum = Number(kuisId);

  const [kuisRow] = await db.select().from(kuis).where(eq(kuis.id, kuisIdNum)).limit(1);
  if (!kuisRow) notFound();

  const sections = await db
    .select()
    .from(section)
    .where(eq(section.kuisId, kuisIdNum))
    .orderBy(asc(section.urutan));

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <Link href="/admin/kuis" className="text-sm text-muted-foreground hover:underline">
            &larr; All kuis
          </Link>
          <h1 className="text-2xl font-semibold">Sections — {kuisRow.judul}</h1>
        </div>
        <Link href={`/admin/kuis/${kuisIdNum}/sections/new`} className={buttonVariants()}>
          + New section
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {sections.length === 0 && <p className="text-muted-foreground">No sections yet.</p>}
        {sections.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between rounded-lg border border-border p-4"
          >
            <div>
              <span className="font-medium">
                {s.urutan}. {s.judul}
              </span>
              <p className="text-sm text-muted-foreground">
                {s.tipeSection} &middot; {s.modeKoreksi}
                {s.durasiMenit ? ` · ${s.durasiMenit} min` : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/admin/kuis/${kuisIdNum}/sections/${s.id}/soal`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Questions
              </Link>
              <Link
                href={`/admin/kuis/${kuisIdNum}/sections/${s.id}/edit`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Edit
              </Link>
              <form action={deleteSectionAction}>
                <input type="hidden" name="id" value={s.id} />
                <input type="hidden" name="kuisId" value={kuisIdNum} />
                <Button variant="destructive" size="sm" type="submit">
                  Delete
                </Button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
