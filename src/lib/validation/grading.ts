import { z } from "zod";

export const manualGradeSchema = z.object({
  jawabanId: z.coerce.number().int().positive(),
  siswaId: z.coerce.number().int().positive(),
  skorManual: z.coerce.number().int().min(1).max(4).optional(),
  labelOrientasi: z.string().trim().optional(),
  catatan: z.string().trim().optional(),
});

export type ManualGradeInput = z.infer<typeof manualGradeSchema>;
