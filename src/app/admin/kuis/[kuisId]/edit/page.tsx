import { redirect, notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { kuis } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { KuisForm } from "../../kuis-form";

export default async function EditKuisPage({
  params,
}: {
  params: Promise<{ kuisId: string }>;
}) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const { kuisId } = await params;
  const [row] = await db
    .select()
    .from(kuis)
    .where(eq(kuis.id, Number(kuisId)))
    .limit(1);
  if (!row) notFound();

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <KuisForm kuis={row} />
    </div>
  );
}
