"use client";

import Image from "next/image";
import { Label } from "@/components/ui/label";
import { useAutosave } from "@/hooks/use-autosave";
import { useQuizProgress } from "./quiz-progress-context";

const SCALE = ["1", "2", "3", "4", "5"];

type Props = {
  soal: { id: number; pertanyaan: string; gambarUrl?: string | null; opsiJawaban: unknown };
  initialValue?: string;
};

export function LikertForm({ soal, initialValue }: Props) {
  const triggerAutosave = useAutosave();
  const { markAnswered } = useQuizProgress();
  const labels = Array.isArray(soal.opsiJawaban) ? (soal.opsiJawaban as string[]) : [];
  const lowLabel = labels[0];
  const highLabel = labels.length > 1 ? labels[labels.length - 1] : undefined;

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
      <div className="flex items-center justify-between gap-2">
        {SCALE.map((value) => (
          <div key={value} className="flex flex-col items-center gap-1">
            <input
              type="radio"
              name={`soal-${soal.id}`}
              value={value}
              id={`soal-${soal.id}-${value}`}
              defaultChecked={initialValue === value}
              onChange={() => handleChange(value)}
              className="size-4"
            />
            <Label
              htmlFor={`soal-${soal.id}-${value}`}
              className="text-sm font-normal tracking-normal normal-case"
            >
              {value}
            </Label>
          </div>
        ))}
      </div>
      {(lowLabel || highLabel) && (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{lowLabel}</span>
          <span>{highLabel}</span>
        </div>
      )}
    </div>
  );
}
