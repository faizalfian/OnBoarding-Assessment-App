import Link from "next/link";
import { redirect } from "next/navigation";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { kuis } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { Button, buttonVariants } from "@/components/ui/button";
import { deleteKuisAction } from "@/actions/quiz";

export default async function KuisListPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const allKuis = await db.select().from(kuis).orderBy(desc(kuis.createdAt));

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Quiz builder</h1>
        <Link href="/admin/kuis/new" className={buttonVariants()}>
          + New kuis
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {allKuis.length === 0 && <p className="text-muted-foreground">No kuis yet.</p>}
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
                    Active
                  </span>
                )}
              </div>
              {k.deskripsi && <p className="text-sm text-muted-foreground">{k.deskripsi}</p>}
            </div>
            <div className="flex items-center gap-2">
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
                  Delete
                </Button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
