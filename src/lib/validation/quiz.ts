import { z } from "zod";

export const tipeSectionValues = [
  "pilgan",
  "klasifikasi",
  "essai",
  "opsi_beralasan",
  "tugas_fisik",
  "likert",
] as const;

export const modeKoreksiValues = ["otomatis", "manual"] as const;

export const kuisSchema = z.object({
  judul: z.string().trim().min(1, "Title is required"),
  deskripsi: z.string().trim().optional(),
  isActive: z.enum(["yes", "no"]).transform((v) => v === "yes"),
});

export type KuisInput = z.infer<typeof kuisSchema>;

export const sectionSchema = z.object({
  kuisId: z.coerce.number().int().positive(),
  judul: z.string().trim().min(1, "Section title is required"),
  urutan: z.coerce.number().int().min(0),
  tipeSection: z.enum(tipeSectionValues),
  modeKoreksi: z.enum(modeKoreksiValues),
  durasiMenit: z.coerce.number().int().positive().optional(),
});

export type SectionInput = z.infer<typeof sectionSchema>;

export const soalSchema = z.object({
  sectionId: z.coerce.number().int().positive(),
  urutan: z.coerce.number().int().min(0),
  pertanyaan: z.string().trim().min(1, "Question text is required"),
  petunjuk: z.string().trim().optional(),
  gambarUrl: z.string().trim().optional(),
  opsiJawaban: z.string().trim().optional(),
  kunciJawaban: z.string().trim().optional(),
  bobotSkor: z.coerce.number().min(0).default(1),
});

export type SoalInput = z.infer<typeof soalSchema>;
