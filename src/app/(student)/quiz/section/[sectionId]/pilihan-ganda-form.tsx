"use client";

import Image from "next/image";
import { Label } from "@/components/ui/label";
import { useAutosave } from "@/hooks/use-autosave";
import { useQuizProgress } from "./quiz-progress-context";

type Props = {
  soal: { id: number; pertanyaan: string; gambarUrl?: string | null; opsiJawaban: unknown };
  initialValue?: string;
};

export function PilihanGandaForm({ soal, initialValue }: Props) {
  const triggerAutosave = useAutosave();
  const { markAnswered } = useQuizProgress();
  const options = Array.isArray(soal.opsiJawaban) ? (soal.opsiJawaban as string[]) : [];

  function handleChange(value: string) {
    markAnswered(soal.id);
    const fd = new FormData();
    fd.set("soalId", String(soal.id));
    fd.set("value", value);
    triggerAutosave(fd);
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
      <p className="font-medium">{soal.pertanyaan}</p>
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
      <div className="flex flex-col gap-2">
        {options.map((opt) => (
          <div key={opt} className="flex items-center gap-2">
            <input
              type="radio"
              name={`soal-${soal.id}`}
              value={opt}
              id={`soal-${soal.id}-${opt}`}
              defaultChecked={initialValue === opt}
              onChange={() => handleChange(opt)}
              className="size-4"
            />
            <Label
              htmlFor={`soal-${soal.id}-${opt}`}
              className="text-sm font-normal tracking-normal normal-case"
            >
              {opt}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
}
