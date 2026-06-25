import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siswa } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { OnboardingForm } from "./onboarding-form";

export default async function OnboardingPage() {
  const session = await getSession();
  if (!session || session.role !== "student") {
    redirect("/login");
  }

  const [profile] = await db
    .select({ profileCompleted: siswa.profileCompleted })
    .from(siswa)
    .where(eq(siswa.userId, session.userId))
    .limit(1);

  if (profile?.profileCompleted) {
    redirect("/dashboard");
  }

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <OnboardingForm />
    </div>
  );
}
