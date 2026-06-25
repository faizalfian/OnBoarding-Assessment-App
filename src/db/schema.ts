import {
  pgTable,
  pgEnum,
  serial,
  integer,
  text,
  varchar,
  boolean,
  jsonb,
  timestamp,
  numeric,
  unique,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const roleEnum = pgEnum("role", ["admin", "student"]);

export const tipeSectionEnum = pgEnum("tipe_section", [
  "pilgan",
  "klasifikasi",
  "essai",
  "opsi_beralasan",
  "tugas_fisik",
  "likert",
]);

export const modeKoreksiEnum = pgEnum("mode_koreksi", ["otomatis", "manual"]);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 100 }).notNull().unique(),
  password: text("password").notNull(),
  role: roleEnum("role").notNull().default("student"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const siswa = pgTable("siswa", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .unique()
    .references(() => users.id, { onDelete: "cascade" }),
  namaLengkap: varchar("nama_lengkap", { length: 150 }),
  agama: varchar("agama", { length: 50 }),
  kecamatan: varchar("kecamatan", { length: 100 }),
  transportasi: varchar("transportasi", { length: 50 }),
  preferensiKarir: varchar("preferensi_karir", { length: 100 }),
  punyaLaptop: boolean("punya_laptop"),
  profileCompleted: boolean("profile_completed").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const kuis = pgTable("kuis", {
  id: serial("id").primaryKey(),
  judul: varchar("judul", { length: 200 }).notNull(),
  deskripsi: text("deskripsi"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const section = pgTable("section", {
  id: serial("id").primaryKey(),
  kuisId: integer("kuis_id")
    .notNull()
    .references(() => kuis.id, { onDelete: "cascade" }),
  judul: varchar("judul", { length: 200 }).notNull(),
  urutan: integer("urutan").notNull().default(0),
  tipeSection: tipeSectionEnum("tipe_section").notNull(),
  modeKoreksi: modeKoreksiEnum("mode_koreksi").notNull().default("otomatis"),
  durasiMenit: integer("durasi_menit"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const soal = pgTable("soal", {
  id: serial("id").primaryKey(),
  sectionId: integer("section_id")
    .notNull()
    .references(() => section.id, { onDelete: "cascade" }),
  urutan: integer("urutan").notNull().default(0),
  pertanyaan: text("pertanyaan").notNull(),
  petunjuk: text("petunjuk"),
  gambarUrl: text("gambar_url"),
  opsiJawaban: jsonb("opsi_jawaban"),
  kunciJawaban: text("kunci_jawaban"),
  bobotSkor: numeric("bobot_skor", { precision: 6, scale: 2 }).notNull().default("1"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const jawaban = pgTable(
  "jawaban",
  {
    id: serial("id").primaryKey(),
    siswaId: integer("siswa_id")
      .notNull()
      .references(() => siswa.id, { onDelete: "cascade" }),
    soalId: integer("soal_id")
      .notNull()
      .references(() => soal.id, { onDelete: "cascade" }),
    isiJawaban: jsonb("isi_jawaban"),
    skorOtomatis: numeric("skor_otomatis", { precision: 6, scale: 2 }),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [unique("jawaban_siswa_soal_unique").on(table.siswaId, table.soalId)]
);

export const penilaianManual = pgTable("penilaian_manual", {
  id: serial("id").primaryKey(),
  jawabanId: integer("jawaban_id")
    .notNull()
    .unique()
    .references(() => jawaban.id, { onDelete: "cascade" }),
  skorManual: integer("skor_manual"),
  labelOrientasi: varchar("label_orientasi", { length: 100 }),
  catatan: text("catatan"),
  dinilaiOlehUserId: integer("dinilai_oleh_user_id").references(() => users.id),
  dinilaiPada: timestamp("dinilai_pada", { withTimezone: true }),
});

export const statusPengerjaanEnum = pgEnum("status_pengerjaan", [
  "belum_mulai",
  "berlangsung",
  "selesai",
]);

export const pengerjaanSection = pgTable(
  "pengerjaan_section",
  {
    id: serial("id").primaryKey(),
    siswaId: integer("siswa_id")
      .notNull()
      .references(() => siswa.id, { onDelete: "cascade" }),
    sectionId: integer("section_id")
      .notNull()
      .references(() => section.id, { onDelete: "cascade" }),
    status: statusPengerjaanEnum("status").notNull().default("belum_mulai"),
    startedAt: timestamp("started_at", { withTimezone: true }),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [unique("pengerjaan_section_siswa_section_unique").on(table.siswaId, table.sectionId)]
);

export const usersRelations = relations(users, ({ one }) => ({
  siswa: one(siswa, { fields: [users.id], references: [siswa.userId] }),
}));

export const siswaRelations = relations(siswa, ({ one, many }) => ({
  user: one(users, { fields: [siswa.userId], references: [users.id] }),
  jawaban: many(jawaban),
  pengerjaanSection: many(pengerjaanSection),
}));

export const kuisRelations = relations(kuis, ({ many }) => ({
  sections: many(section),
}));

export const sectionRelations = relations(section, ({ one, many }) => ({
  kuis: one(kuis, { fields: [section.kuisId], references: [kuis.id] }),
  soal: many(soal),
  pengerjaanSection: many(pengerjaanSection),
}));

export const soalRelations = relations(soal, ({ one, many }) => ({
  section: one(section, { fields: [soal.sectionId], references: [section.id] }),
  jawaban: many(jawaban),
}));

export const jawabanRelations = relations(jawaban, ({ one }) => ({
  siswa: one(siswa, { fields: [jawaban.siswaId], references: [siswa.id] }),
  soal: one(soal, { fields: [jawaban.soalId], references: [soal.id] }),
  penilaianManual: one(penilaianManual, {
    fields: [jawaban.id],
    references: [penilaianManual.jawabanId],
  }),
}));

export const penilaianManualRelations = relations(penilaianManual, ({ one }) => ({
  jawaban: one(jawaban, { fields: [penilaianManual.jawabanId], references: [jawaban.id] }),
}));

export const pengerjaanSectionRelations = relations(pengerjaanSection, ({ one }) => ({
  siswa: one(siswa, { fields: [pengerjaanSection.siswaId], references: [siswa.id] }),
  section: one(section, { fields: [pengerjaanSection.sectionId], references: [section.id] }),
}));
