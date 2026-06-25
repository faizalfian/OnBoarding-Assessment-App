import "server-only";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { siswa } from "@/db/schema";
import { getSession, type SessionPayload } from "@/lib/auth/session";

export async function requireSiswa(): Promise<{ session: SessionPayload; siswaId: number }> {
  const session = await getSession();
  if (!session || session.role !== "student") {
    redirect("/login");
  }

  const [profile] = await db.select().from(siswa).where(eq(siswa.userId, session.userId)).limit(1);
  if (!profile || !profile.profileCompleted) {
    redirect("/onboarding");
  }

  return { session, siswaId: profile.id };
}
