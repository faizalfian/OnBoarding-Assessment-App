"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { users } from "@/db/schema";
import { verifyPassword } from "@/lib/auth/password";
import { createSession, destroySession } from "@/lib/auth/session";
import { loginSchema } from "@/lib/validation/auth";

export type LoginActionState = {
  error?: string;
};

export async function loginAction(
  _prevState: LoginActionState,
  formData: FormData
): Promise<LoginActionState> {
  const parsed = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Input tidak valid" };
  }

  const { username, password } = parsed.data;

  const [user] = await db.select().from(users).where(eq(users.username, username)).limit(1);

  if (!user) {
    return { error: "Username atau password salah" };
  }

  const isValid = await verifyPassword(password, user.password);
  if (!isValid) {
    return { error: "Username atau password salah" };
  }

  await createSession({ userId: user.id, username: user.username, role: user.role });

  if (user.role === "admin") {
    redirect("/admin/dashboard");
  }
  redirect("/onboarding");
}

export async function logoutAction() {
  await destroySession();
  redirect("/login");
}
