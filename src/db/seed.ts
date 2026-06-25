import "dotenv/config";
import { eq } from "drizzle-orm";
import { db } from "./index";
import { users, kuis, section, soal } from "./schema";
import { hashPassword } from "../lib/auth/password";

async function seedAdmin() {
  const username = process.env.SEED_ADMIN_USERNAME;
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error("SEED_ADMIN_USERNAME / SEED_ADMIN_PASSWORD must be set in .env");
  }

  const [existing] = await db.select().from(users).where(eq(users.username, username)).limit(1);
  if (existing) {
    console.log(`Admin "${username}" already exists, skipping.`);
    return;
  }

  const hashed = await hashPassword(password);
  await db.insert(users).values({ username, password: hashed, role: "admin" });
  console.log(`Admin "${username}" created.`);
}

async function seedStudents() {
  const COUNT = 72; // matches PRD's "72 students simultaneously"
  const defaultPassword = process.env.SEED_STUDENT_PASSWORD ?? "siswa123";

  let created = 0;
  for (let i = 1; i <= COUNT; i++) {
    const username = `siswa${String(i).padStart(2, "0")}`;
    const [existing] = await db.select().from(users).where(eq(users.username, username)).limit(1);
    if (existing) continue;

    const hashed = await hashPassword(defaultPassword);
    await db.insert(users).values({ username, password: hashed, role: "student" });
    created++;
  }
  console.log(`Student seeding complete (${created} created, ${COUNT - created} already existed).`);
}

async function seedSampleQuiz() {
  const judul = "Contoh Asesmen Penjurusan";
  const [existing] = await db.select().from(kuis).where(eq(kuis.judul, judul)).limit(1);
  if (existing) {
    console.log(`Sample kuis "${judul}" already exists, skipping.`);
    return;
  }

  const [createdKuis] = await db
    .insert(kuis)
    .values({ judul, deskripsi: "Quiz sample untuk uji coba engine", isActive: true })
    .returning();

  type SeedSoal = {
    pertanyaan: string;
    opsiJawaban?: string[];
    kunciJawaban?: string;
    bobotSkor?: string;
  };

  type SeedSection = {
    judul: string;
    tipeSection: "pilgan" | "klasifikasi" | "essai" | "opsi_beralasan" | "tugas_fisik";
    modeKoreksi: "otomatis" | "manual";
    durasiMenit: number;
    urutan: number;
    soal: SeedSoal[];
  };

  // modeKoreksi here mirrors the PRD's naming intent (otomatis = auto-keyed, manual =
  // forwarded to the grading dashboard); the actual app logic gates auto-grading and the
  // grading dashboard strictly by tipeSection (pilgan, and essai/opsi_beralasan respectively),
  // since free-text answers have no sensible key to auto-match and klasifikasi is never graded.
  const sectionsToCreate: SeedSection[] = [
    {
      judul: "Pilihan Ganda",
      tipeSection: "pilgan" as const,
      modeKoreksi: "otomatis" as const,
      durasiMenit: 10,
      urutan: 0,
      soal: [
        { pertanyaan: "2 + 2 = ?", opsiJawaban: ["3", "4", "5"], kunciJawaban: "4", bobotSkor: "1" },
        {
          pertanyaan: "Ibu kota Indonesia?",
          opsiJawaban: ["Bandung", "Jakarta", "Surabaya"],
          kunciJawaban: "Jakarta",
          bobotSkor: "1",
        },
      ],
    },
    {
      judul: "Klasifikasi Minat",
      tipeSection: "klasifikasi" as const,
      modeKoreksi: "otomatis" as const,
      durasiMenit: 10,
      urutan: 1,
      soal: [
        {
          pertanyaan: "Saya lebih suka bekerja dengan...",
          opsiJawaban: ["Mesin", "Orang", "Data"],
        },
      ],
    },
    {
      judul: "Esai Singkat",
      tipeSection: "essai" as const,
      modeKoreksi: "manual" as const,
      durasiMenit: 15,
      urutan: 2,
      soal: [{ pertanyaan: "Ceritakan pengalaman organisasi Anda." }],
    },
    {
      judul: "Opsi Beralasan",
      tipeSection: "opsi_beralasan" as const,
      modeKoreksi: "manual" as const,
      durasiMenit: 10,
      urutan: 3,
      soal: [
        {
          pertanyaan: "Pilih bidang minat dan jelaskan alasannya.",
          opsiJawaban: ["RPL", "TKJ", "DKV"],
        },
      ],
    },
    {
      judul: "Tugas Fisik",
      tipeSection: "tugas_fisik" as const,
      modeKoreksi: "manual" as const,
      durasiMenit: 20,
      urutan: 4,
      soal: [{ pertanyaan: "Kerjakan lembar gambar yang dibagikan, lalu konfirmasi di bawah." }],
    },
  ];

  for (const s of sectionsToCreate) {
    const [createdSection] = await db
      .insert(section)
      .values({
        kuisId: createdKuis.id,
        judul: s.judul,
        urutan: s.urutan,
        tipeSection: s.tipeSection,
        modeKoreksi: s.modeKoreksi,
        durasiMenit: s.durasiMenit,
      })
      .returning();

    for (const [idx, q] of s.soal.entries()) {
      await db.insert(soal).values({
        sectionId: createdSection.id,
        urutan: idx,
        pertanyaan: q.pertanyaan,
        opsiJawaban: q.opsiJawaban ?? null,
        kunciJawaban: q.kunciJawaban ?? null,
        bobotSkor: q.bobotSkor ?? "1",
      });
    }
  }

  console.log(`Sample kuis "${judul}" created with ${sectionsToCreate.length} sections.`);
}

async function main() {
  await seedAdmin();
  await seedStudents();
  await seedSampleQuiz();
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
