import { redirect } from "next/navigation";
import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { kuis } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { Button, buttonVariants } from "@/components/ui/button";
import { toggleKuisActiveAction } from "@/actions/quiz";
import { LiveMonitor } from "./live-monitor";

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const [activeKuis] = await db.select().from(kuis).where(eq(kuis.isActive, true)).limit(1);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Dashboard admin</h1>
      <p className="text-muted-foreground">Ekspor CSV akan tersedia pada fase berikutnya.</p>
      <nav className="mt-4 flex gap-4">
        <Link href="/admin/kuis" className="text-primary underline-offset-4 hover:underline">
          Pembuat kuis
        </Link>
        <Link href="/admin/grading" className="text-primary underline-offset-4 hover:underline">
          Penilaian manual
        </Link>
      </nav>

      <div className="mt-6 rounded-lg border border-border p-4">
        <h2 className="text-lg font-semibold">Kuis aktif</h2>
        {activeKuis ? (
          <div className="mt-2 flex items-center justify-between">
            <span className="font-medium">{activeKuis.judul}</span>
            <form action={toggleKuisActiveAction}>
              <input type="hidden" name="id" value={activeKuis.id} />
              <input type="hidden" name="isActive" value="false" />
              <input type="hidden" name="redirectTo" value="/admin/dashboard" />
              <Button variant="outline" size="sm" type="submit">
                Nonaktifkan
              </Button>
            </form>
          </div>
        ) : (
          <p className="mt-2 text-muted-foreground">
            Belum ada kuis aktif.{" "}
            <Link href="/admin/kuis" className={buttonVariants({ variant: "outline", size: "sm" })}>
              Aktifkan satu
            </Link>
          </p>
        )}
      </div>

      <LiveMonitor />
    </div>
  );
}
