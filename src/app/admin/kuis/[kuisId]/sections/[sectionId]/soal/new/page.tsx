import { redirect, notFound } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { section, soal } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { SoalForm } from "../soal-form";

export default async function NewSoalPage({
  params,
}: {
  params: Promise<{ kuisId: string; sectionId: string }>;
}) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const { kuisId, sectionId } = await params;
  const sectionIdNum = Number(sectionId);
  const [sectionRow] = await db.select().from(section).where(eq(section.id, sectionIdNum)).limit(1);
  if (!sectionRow) notFound();

  const [lastSoal] = await db
    .select({ urutan: soal.urutan })
    .from(soal)
    .where(eq(soal.sectionId, sectionIdNum))
    .orderBy(desc(soal.urutan))
    .limit(1);
  const nextUrutan = (lastSoal?.urutan ?? 0) + 1;

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <SoalForm
        kuisId={Number(kuisId)}
        sectionId={sectionIdNum}
        nextUrutan={nextUrutan}
        defaultPertanyaan={sectionRow.tipeSection === "likert" ? undefined : sectionRow.judul}
        tipeSection={sectionRow.tipeSection}
      />
    </div>
  );
}
