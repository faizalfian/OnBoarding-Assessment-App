import { redirect, notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { soal, section } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { SoalForm } from "../../soal-form";

export default async function EditSoalPage({
  params,
}: {
  params: Promise<{ kuisId: string; sectionId: string; soalId: string }>;
}) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const { kuisId, sectionId, soalId } = await params;
  const [row] = await db
    .select()
    .from(soal)
    .where(eq(soal.id, Number(soalId)))
    .limit(1);
  if (!row) notFound();

  const [sectionRow] = await db
    .select()
    .from(section)
    .where(eq(section.id, Number(sectionId)))
    .limit(1);
  if (!sectionRow) notFound();

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <SoalForm
        kuisId={Number(kuisId)}
        sectionId={Number(sectionId)}
        soal={row}
        tipeSection={sectionRow.tipeSection}
      />
    </div>
  );
}
