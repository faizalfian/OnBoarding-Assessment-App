import Link from "next/link";
import { redirect } from "next/navigation";
import { and, desc, eq, ilike, or } from "drizzle-orm";
import { db } from "@/db";
import { users, siswa } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { deleteUserAction } from "@/actions/user";

export default async function UsersListPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  const rows = await db
    .select({
      id: users.id,
      username: users.username,
      namaLengkap: siswa.namaLengkap,
      profileCompleted: siswa.profileCompleted,
      createdAt: users.createdAt,
    })
    .from(users)
    .leftJoin(siswa, eq(siswa.userId, users.id))
    .where(
      query
        ? and(
            eq(users.role, "student"),
            or(ilike(users.username, `%${query}%`), ilike(siswa.namaLengkap, `%${query}%`))
          )
        : eq(users.role, "student")
    )
    .orderBy(desc(users.createdAt));

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Manajemen pengguna</h1>
        <div className="flex items-center gap-2">
          <Link href="/admin/users/import" className={buttonVariants({ variant: "outline" })}>
            Impor CSV
          </Link>
          <Link href="/admin/users/new" className={buttonVariants()}>
            + Tambah pengguna
          </Link>
        </div>
      </div>

      <form method="GET" className="mt-6 flex items-center gap-2">
        <Input
          type="text"
          name="q"
          defaultValue={query}
          placeholder="Cari berdasarkan nama atau username"
          className="max-w-sm"
        />
        <Button type="submit" variant="outline">
          Cari
        </Button>
        {query && (
          <Link href="/admin/users" className={buttonVariants({ variant: "ghost" })}>
            Bersihkan
          </Link>
        )}
      </form>

      <div className="mt-4 flex flex-col gap-3">
        {rows.length === 0 && (
          <p className="text-muted-foreground">
            {query ? `Tidak ada pengguna yang cocok dengan "${query}".` : "Belum ada pengguna."}
          </p>
        )}
        {rows.map((u) => (
          <div
            key={u.id}
            className="flex items-center justify-between rounded-lg border border-border p-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium">{u.namaLengkap || "(tanpa nama)"}</span>
                <span className="text-sm text-muted-foreground">@{u.username}</span>
                {u.profileCompleted ? (
                  <span className="rounded bg-primary/10 px-2 py-0.5 text-xs text-primary">
                    Sudah onboarding
                  </span>
                ) : (
                  <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                    Belum onboarding
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                Dibuat {u.createdAt.toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/admin/users/${u.id}`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Lihat
              </Link>
              <Link
                href={`/admin/users/${u.id}/edit`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Edit
              </Link>
              <form action={deleteUserAction}>
                <input type="hidden" name="id" value={u.id} />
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
