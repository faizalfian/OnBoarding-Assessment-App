import Link from "next/link";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siswa, kuis } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { getSectionsWithStatus } from "@/lib/quiz/attempt";
import { buttonVariants } from "@/components/ui/button";

const STATUS_LABEL: Record<string, string> = {
  locked: "Locked",
  belum_mulai: "Not started",
  berlangsung: "In progress",
  selesai: "Done",
};

export default async function StudentDashboardPage() {
  const session = await getSession();
  if (!session || session.role !== "student") {
    redirect("/login");
  }

  const [profile] = await db
    .select()
    .from(siswa)
    .where(eq(siswa.userId, session.userId))
    .limit(1);

  if (!profile?.profileCompleted) {
    redirect("/onboarding");
  }

  const [activeKuis] = await db.select().from(kuis).where(eq(kuis.isActive, true)).limit(1);
  const sections = activeKuis ? await getSectionsWithStatus(activeKuis.id, profile.id) : [];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Welcome, {profile.namaLengkap}</h1>

      {!activeKuis && (
        <p className="mt-2 text-muted-foreground">No active quiz right now.</p>
      )}

      {activeKuis && (
        <div className="mt-6 flex flex-col gap-3">
          <h2 className="text-lg font-medium">{activeKuis.judul}</h2>
          {sections.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-lg border border-border p-4"
            >
              <div>
                <span className="font-medium">
                  {s.urutan + 1}. {s.judul}
                </span>
                <p className="text-sm text-muted-foreground">{STATUS_LABEL[s.status]}</p>
              </div>
              {(s.status === "belum_mulai" || s.status === "berlangsung") && (
                <Link href={`/quiz/section/${s.id}`} className={buttonVariants({ size: "sm" })}>
                  {s.status === "berlangsung" ? "Resume" : "Start"}
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
