"use client";

import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAutosave } from "@/hooks/use-autosave";
import { useQuizProgress } from "./quiz-progress-context";

type Props = {
  soal: { id: number; pertanyaan: string; gambarUrl?: string | null; petunjuk?: string | null; opsiJawaban: unknown };
  initialValue?: string;
};

export function EssaiForm({ soal, initialValue }: Props) {
  const triggerAutosave = useAutosave();
  const { markAnswered } = useQuizProgress();
  const answerType = Array.isArray(soal.opsiJawaban) ? soal.opsiJawaban[0] : "text";

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) {
    if (e.target.value.trim()) markAnswered(soal.id);
    const fd = new FormData();
    fd.set("soalId", String(soal.id));
    fd.set("value", e.target.value);
    triggerAutosave(fd);
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
      <p className="font-medium">{soal.pertanyaan}</p>
      {soal.petunjuk && (
        <div className="rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">
          <span className="font-medium">Petunjuk:</span> {soal.petunjuk}
        </div>
      )}
      {soal.gambarUrl && (
        <Image
          src={soal.gambarUrl}
          alt="Gambar soal"
          width={600}
          height={400}
          unoptimized
          className="max-h-64 w-auto rounded-md object-contain"
        />
      )}
      {answerType === "number" ? (
        <Input type="number" defaultValue={initialValue} onChange={handleChange} />
      ) : answerType === "short_text" ? (
        <Input type="text" defaultValue={initialValue} onChange={handleChange} />
      ) : (
        <Textarea defaultValue={initialValue} onChange={handleChange} rows={6} />
      )}
    </div>
  );
}
