import Link from "next/link";
import { redirect } from "next/navigation";
import { desc, eq, sum } from "drizzle-orm";
import { db } from "@/db";
import { kuis, section } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { Button, buttonVariants } from "@/components/ui/button";
import { deleteKuisAction, toggleKuisActiveAction } from "@/actions/quiz";

export default async function KuisListPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const allKuis = await db.select().from(kuis).orderBy(desc(kuis.createdAt));

  const durationRows = await db
    .select({ kuisId: section.kuisId, total: sum(section.durasiMenit) })
    .from(section)
    .groupBy(section.kuisId);
  const durationMap = Object.fromEntries(
    durationRows.map((r) => [r.kuisId, r.total ? Number(r.total) : 0])
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Pembuat kuis</h1>
        <Link href="/admin/kuis/new" className={buttonVariants()}>
          + Kuis baru
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {allKuis.length === 0 && <p className="text-muted-foreground">Belum ada kuis.</p>}
        {allKuis.map((k) => (
          <div
            key={k.id}
            className="flex items-center justify-between rounded-lg border border-border p-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium">{k.judul}</span>
                {k.isActive && (
                  <span className="rounded bg-primary/10 px-2 py-0.5 text-xs text-primary">
                    Aktif
                  </span>
                )}
              </div>
              {k.deskripsi && <p className="text-sm text-muted-foreground">{k.deskripsi}</p>}
              <p className="text-sm text-muted-foreground">
                Total durasi: {durationMap[k.id] ? `${durationMap[k.id]} menit` : "—"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <form action={toggleKuisActiveAction}>
                <input type="hidden" name="id" value={k.id} />
                <input type="hidden" name="isActive" value={k.isActive ? "false" : "true"} />
                <input type="hidden" name="redirectTo" value="/admin/kuis" />
                <Button variant={k.isActive ? "outline" : "default"} size="sm" type="submit">
                  {k.isActive ? "Nonaktifkan" : "Aktifkan"}
                </Button>
              </form>
              <Link
                href={`/admin/kuis/${k.id}/sections`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Sections
              </Link>
              <Link
                href={`/admin/kuis/${k.id}/edit`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Edit
              </Link>
              <form action={deleteKuisAction}>
                <input type="hidden" name="id" value={k.id} />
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
