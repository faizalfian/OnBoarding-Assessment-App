import type { SectionStatus } from "@/lib/quiz/attempt";

export const SECTION_STATUS_LABEL: Record<SectionStatus, string> = {
  locked: "Terkunci",
  belum_mulai: "Belum mulai",
  berlangsung: "Sedang berlangsung",
  selesai: "Selesai",
};
