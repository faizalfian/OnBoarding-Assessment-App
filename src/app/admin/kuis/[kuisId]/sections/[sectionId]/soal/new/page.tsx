import { redirect, notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { section } from "@/db/schema";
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

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <SoalForm kuisId={Number(kuisId)} sectionId={sectionIdNum} />
    </div>
  );
}
