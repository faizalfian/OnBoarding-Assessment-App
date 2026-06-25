import { z } from "zod";

export const autosaveSchema = z.object({
  soalId: z.coerce.number().int().positive(),
  value: z.string(),
  reason: z.string().optional(),
});

export type AutosaveInput = z.infer<typeof autosaveSchema>;

export const sectionActionSchema = z.object({
  sectionId: z.coerce.number().int().positive(),
});

export type SectionActionInput = z.infer<typeof sectionActionSchema>;
