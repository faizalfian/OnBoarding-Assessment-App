import Link from "next/link";
import { redirect } from "next/navigation";
import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import { jawaban, soal, section, siswa, users, penilaianManual } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { buttonVariants } from "@/components/ui/button";

const GRADABLE_TYPES = ["essai", "opsi_beralasan"] as const;

export default async function GradingListPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const pending = await db
    .select({
      siswaId: jawaban.siswaId,
      namaLengkap: siswa.namaLengkap,
      username: users.username,
      pendingCount: sql<number>`count(*)`.as("pending_count"),
    })
    .from(jawaban)
    .innerJoin(soal, eq(jawaban.soalId, soal.id))
    .innerJoin(section, eq(soal.sectionId, section.id))
    .innerJoin(siswa, eq(jawaban.siswaId, siswa.id))
    .innerJoin(users, eq(siswa.userId, users.id))
    .leftJoin(penilaianManual, eq(penilaianManual.jawabanId, jawaban.id))
    .where(and(inArray(section.tipeSection, GRADABLE_TYPES), isNull(penilaianManual.id)))
    .groupBy(jawaban.siswaId, siswa.namaLengkap, users.username);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Manual grading</h1>
      <p className="text-muted-foreground">
        Students with ungraded essai / opsi beralasan answers.
      </p>

      <div className="mt-6 flex flex-col gap-3">
        {pending.length === 0 && (
          <p className="text-muted-foreground">Nothing pending review.</p>
        )}
        {pending.map((row) => (
          <div
            key={row.siswaId}
            className="flex items-center justify-between rounded-lg border border-border p-4"
          >
            <div>
              <span className="font-medium">{row.namaLengkap ?? row.username}</span>
              <p className="text-sm text-muted-foreground">{row.pendingCount} pending</p>
            </div>
            <Link
              href={`/admin/grading/${row.siswaId}`}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Review
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
