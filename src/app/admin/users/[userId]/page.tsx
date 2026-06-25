import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users, siswa } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium">{value || "—"}</p>
    </div>
  );
}

export default async function UserProfilePage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const { userId } = await params;
  const userIdNum = Number(userId);

  const [row] = await db
    .select({
      id: users.id,
      username: users.username,
      role: users.role,
      createdAt: users.createdAt,
      namaLengkap: siswa.namaLengkap,
      agama: siswa.agama,
      kecamatan: siswa.kecamatan,
      transportasi: siswa.transportasi,
      preferensiKarir: siswa.preferensiKarir,
      punyaLaptop: siswa.punyaLaptop,
      profileCompleted: siswa.profileCompleted,
    })
    .from(users)
    .leftJoin(siswa, eq(siswa.userId, users.id))
    .where(eq(users.id, userIdNum))
    .limit(1);
  if (!row || row.role !== "student") notFound();

  return (
    <div className="p-6">
      <Link href="/admin/users" className="text-sm text-muted-foreground hover:underline">
        &larr; Semua pengguna
      </Link>

      <div className="mt-2 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{row.namaLengkap || row.username}</h1>
        <div className="flex items-center gap-2">
          <Link
            href={`/admin/grading/${row.id}`}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Penilaian
          </Link>
          <Link
            href={`/admin/users/${row.id}/edit`}
            className={buttonVariants({ size: "sm" })}
          >
            Edit
          </Link>
        </div>
      </div>

      <Card className="mt-6 max-w-2xl">
        <CardHeader>
          <CardTitle>Profil</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <Field label="Username" value={row.username} />
          <Field
            label="Status onboarding"
            value={row.profileCompleted ? "Selesai" : "Belum selesai"}
          />
          <Field label="Nama lengkap" value={row.namaLengkap ?? ""} />
          <Field label="Agama" value={row.agama ?? ""} />
          <Field label="Kecamatan" value={row.kecamatan ?? ""} />
          <Field label="Transportasi" value={row.transportasi ?? ""} />
          <Field label="Preferensi karir" value={row.preferensiKarir ?? ""} />
          <Field
            label="Punya laptop"
            value={row.punyaLaptop === null ? "" : row.punyaLaptop ? "Ya" : "Tidak"}
          />
          <Field label="Dibuat" value={row.createdAt.toLocaleString()} />
        </CardContent>
      </Card>
    </div>
  );
}
