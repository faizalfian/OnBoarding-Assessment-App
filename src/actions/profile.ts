"use server";

import { redirect } from "next/navigation";
import { db } from "@/db";
import { siswa } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { onboardingSchema } from "@/lib/validation/profile";

export type OnboardingActionState = {
  error?: string;
};

export async function completeOnboardingAction(
  _prevState: OnboardingActionState,
  formData: FormData
): Promise<OnboardingActionState> {
  const session = await getSession();
  if (!session || session.role !== "student") {
    redirect("/login");
  }

  const parsed = onboardingSchema.safeParse({
    namaLengkap: formData.get("namaLengkap"),
    agama: formData.get("agama"),
    kecamatan: formData.get("kecamatan"),
    transportasi: formData.get("transportasi"),
    preferensiKarir: formData.get("preferensiKarir"),
    punyaLaptop: formData.get("punyaLaptop"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Input tidak valid" };
  }

  await db
    .insert(siswa)
    .values({ userId: session.userId, ...parsed.data, profileCompleted: true })
    .onConflictDoUpdate({
      target: siswa.userId,
      set: { ...parsed.data, profileCompleted: true, updatedAt: new Date() },
    });

  redirect("/dashboard");
}
