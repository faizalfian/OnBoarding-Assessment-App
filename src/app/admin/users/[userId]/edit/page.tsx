import { redirect, notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users, siswa } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { UserForm } from "../../user-form";

export default async function EditUserPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const { userId } = await params;
  const [row] = await db
    .select({
      id: users.id,
      username: users.username,
      namaLengkap: siswa.namaLengkap,
    })
    .from(users)
    .leftJoin(siswa, eq(siswa.userId, users.id))
    .where(eq(users.id, Number(userId)))
    .limit(1);
  if (!row) notFound();

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <UserForm user={row} />
    </div>
  );
}
