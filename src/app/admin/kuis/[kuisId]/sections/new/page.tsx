import { redirect, notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { kuis } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { SectionForm } from "../section-form";

export default async function NewSectionPage({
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

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <SectionForm kuisId={kuisIdNum} />
    </div>
  );
}
