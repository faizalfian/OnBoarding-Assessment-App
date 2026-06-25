import { redirect, notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { section } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { SectionForm } from "../../section-form";

export default async function EditSectionPage({
  params,
}: {
  params: Promise<{ kuisId: string; sectionId: string }>;
}) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const { kuisId, sectionId } = await params;
  const [row] = await db
    .select()
    .from(section)
    .where(eq(section.id, Number(sectionId)))
    .limit(1);
  if (!row) notFound();

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <SectionForm kuisId={Number(kuisId)} section={row} />
    </div>
  );
}
