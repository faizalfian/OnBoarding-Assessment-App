import { z } from "zod";

export const agamaOptions = [
  "Islam",
  "Kristen Protestan",
  "Katolik",
  "Hindu",
  "Buddha",
  "Konghucu",
] as const;

export const onboardingSchema = z.object({
  namaLengkap: z.string().trim().min(1, "Full name is required"),
  agama: z.string().trim().min(1, "Religion is required"),
  kecamatan: z.string().trim().min(1, "Sub-district is required"),
  transportasi: z.string().trim().min(1, "Transportation is required"),
  preferensiKarir: z.string().trim().min(1, "Career preference is required"),
  punyaLaptop: z.enum(["yes", "no"]).transform((v) => v === "yes"),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;
