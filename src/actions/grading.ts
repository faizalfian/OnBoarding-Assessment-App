"use server";

import { redirect } from "next/navigation";
import { db } from "@/db";
import { penilaianManual } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { manualGradeSchema } from "@/lib/validation/grading";

export type GradingActionState = { error?: string };

export async function submitManualGradeAction(
  _prevState: GradingActionState,
  formData: FormData
): Promise<GradingActionState> {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const parsed = manualGradeSchema.safeParse({
    jawabanId: formData.get("jawabanId"),
    siswaId: formData.get("siswaId"),
    skorManual: formData.get("skorManual") || undefined,
    labelOrientasi: formData.get("labelOrientasi") || undefined,
    catatan: formData.get("catatan") || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const { jawabanId, siswaId, skorManual, labelOrientasi, catatan } = parsed.data;

  const now = new Date();
  await db
    .insert(penilaianManual)
    .values({
      jawabanId,
      skorManual,
      labelOrientasi,
      catatan,
      dinilaiOlehUserId: session.userId,
      dinilaiPada: now,
    })
    .onConflictDoUpdate({
      target: penilaianManual.jawabanId,
      set: { skorManual, labelOrientasi, catatan, dinilaiOlehUserId: session.userId, dinilaiPada: now },
    });

  redirect(`/admin/grading/${siswaId}`);
}
