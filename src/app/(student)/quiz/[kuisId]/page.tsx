import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siswa, kuis } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { getSectionsWithStatus } from "@/lib/quiz/attempt";
import { SECTION_STATUS_LABEL } from "@/lib/quiz/labels";
import { StartQuizButton } from "./start-quiz-button";

export default async function QuizDetailPage({
  params,
}: {
  params: Promise<{ kuisId: string }>;
}) {
  const { kuisId } = await params;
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

  const [activeKuis] = await db
    .select()
    .from(kuis)
    .where(eq(kuis.id, Number(kuisId)))
    .limit(1);

  if (!activeKuis || !activeKuis.isActive) {
    redirect("/dashboard");
  }

  const sections = await getSectionsWithStatus(activeKuis.id, profile.id);
  const target = sections.find((s) => s.status !== "selesai");
  const isFreshStart = target?.status === "belum_mulai" && target.urutan === 0;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">{activeKuis.judul}</h1>
      {activeKuis.deskripsi && (
        <p className="mt-2 text-muted-foreground">{activeKuis.deskripsi}</p>
      )}

      <div className="mt-6 flex flex-col gap-3">
        {sections.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between rounded-lg border border-border p-4"
          >
            <span className="font-medium">
              {s.urutan + 1}. {s.judul}
            </span>
            <p className="text-sm text-muted-foreground">{SECTION_STATUS_LABEL[s.status]}</p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        {target ? (
          <StartQuizButton sectionId={target.id} isFreshStart={isFreshStart} />
        ) : (
          <p className="text-muted-foreground">Kuis ini sudah kamu selesaikan.</p>
        )}
      </div>
    </div>
  );
}
