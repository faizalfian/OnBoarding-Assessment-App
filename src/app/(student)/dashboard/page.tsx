import Link from "next/link";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siswa, kuis } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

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

  const activeQuizzes = await db.select().from(kuis).where(eq(kuis.isActive, true));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Selamat datang, {profile.namaLengkap}</h1>

      {activeQuizzes.length === 0 && (
        <p className="mt-2 text-muted-foreground">Belum ada kuis aktif saat ini.</p>
      )}

      {activeQuizzes.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {activeQuizzes.map((q) => (
            <Card key={q.id}>
              <CardHeader>
                <CardTitle>{q.judul}</CardTitle>
                {q.deskripsi && (
                  <CardDescription className="line-clamp-2">{q.deskripsi}</CardDescription>
                )}
              </CardHeader>
              <CardFooter>
                <Link href={`/quiz/${q.id}`} className={buttonVariants({ size: "sm" })}>
                  Lihat Kuis
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
