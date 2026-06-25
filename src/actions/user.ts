"use server";

import { eq, and, ne } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { users, siswa } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { hashPassword } from "@/lib/auth/password";
import { userCreateSchema, userEditSchema, csvRowSchema } from "@/lib/validation/user";
import { parseUserCsv } from "@/lib/csv";

export type UserActionState = { error?: string };

export type ImportRowResult = {
  lineNumber: number;
  username: string;
  status: "success" | "error";
  message?: string;
};

export type ImportActionState = {
  error?: string;
  results?: ImportRowResult[];
  summary?: { created: number; failed: number };
};

async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }
  return session;
}

export async function createUserAction(
  _prevState: UserActionState,
  formData: FormData
): Promise<UserActionState> {
  await requireAdmin();

  const parsed = userCreateSchema.safeParse({
    username: formData.get("username"),
    namaLengkap: formData.get("namaLengkap"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Input tidak valid" };
  }
  const { username, namaLengkap, password } = parsed.data;

  const [existing] = await db.select().from(users).where(eq(users.username, username)).limit(1);
  if (existing) {
    return { error: "Username sudah digunakan" };
  }

  const hashed = await hashPassword(password);
  const [newUser] = await db
    .insert(users)
    .values({ username, password: hashed, role: "student" })
    .returning();

  await db.insert(siswa).values({ userId: newUser.id, namaLengkap, profileCompleted: false });

  redirect("/admin/users");
}

export async function updateUserAction(
  _prevState: UserActionState,
  formData: FormData
): Promise<UserActionState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const parsed = userEditSchema.safeParse({
    username: formData.get("username"),
    namaLengkap: formData.get("namaLengkap"),
    password: formData.get("password") || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Input tidak valid" };
  }
  const { username, namaLengkap, password } = parsed.data;

  const [existing] = await db
    .select()
    .from(users)
    .where(and(eq(users.username, username), ne(users.id, id)))
    .limit(1);
  if (existing) {
    return { error: "Username sudah digunakan" };
  }

  const updates: { username: string; password?: string } = { username };
  if (password) {
    updates.password = await hashPassword(password);
  }

  await db.update(users).set(updates).where(eq(users.id, id));
  await db
    .update(siswa)
    .set({ namaLengkap, updatedAt: new Date() })
    .where(eq(siswa.userId, id));

  redirect("/admin/users");
}

export async function deleteUserAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  await db.delete(users).where(eq(users.id, id));
  redirect("/admin/users");
}

export async function importUsersAction(
  _prevState: ImportActionState,
  formData: FormData
): Promise<ImportActionState> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Silakan pilih file CSV" };
  }

  const content = await file.text();
  const { rows, errors } = parseUserCsv(content);

  const results: ImportRowResult[] = errors.map((e) => ({
    lineNumber: e.lineNumber,
    username: "",
    status: "error",
    message: e.message,
  }));

  const existingUsers = await db.select({ username: users.username }).from(users);
  const takenUsernames = new Set(existingUsers.map((u) => u.username));

  for (const row of rows) {
    const parsed = csvRowSchema.safeParse(row);
    if (!parsed.success) {
      results.push({
        lineNumber: row.lineNumber,
        username: row.username,
        status: "error",
        message: parsed.error.issues[0]?.message ?? "Baris tidak valid",
      });
      continue;
    }

    const { username, namaLengkap, password } = parsed.data;

    if (takenUsernames.has(username)) {
      results.push({
        lineNumber: row.lineNumber,
        username,
        status: "error",
        message: "Username sudah digunakan",
      });
      continue;
    }

    try {
      const hashed = await hashPassword(password);
      await db.transaction(async (tx) => {
        const [newUser] = await tx
          .insert(users)
          .values({ username, password: hashed, role: "student" })
          .returning();
        await tx.insert(siswa).values({ userId: newUser.id, namaLengkap, profileCompleted: false });
      });
      takenUsernames.add(username);
      results.push({ lineNumber: row.lineNumber, username, status: "success" });
    } catch {
      results.push({
        lineNumber: row.lineNumber,
        username,
        status: "error",
        message: "Gagal membuat pengguna",
      });
    }
  }

  results.sort((a, b) => a.lineNumber - b.lineNumber);
  const created = results.filter((r) => r.status === "success").length;
  const failed = results.filter((r) => r.status === "error").length;

  return { results, summary: { created, failed } };
}
