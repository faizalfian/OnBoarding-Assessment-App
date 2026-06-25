"use client";

import { useState } from "react";
import Image from "next/image";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAutosave } from "@/hooks/use-autosave";
import { useQuizProgress } from "./quiz-progress-context";

type Props = {
  soal: { id: number; pertanyaan: string; gambarUrl?: string | null; opsiJawaban: unknown };
  initialValue?: { pilihan: string; alasan: string };
};

export function OpsiBeralasanForm({ soal, initialValue }: Props) {
  const triggerAutosave = useAutosave();
  const { markAnswered } = useQuizProgress();
  const options = Array.isArray(soal.opsiJawaban) ? (soal.opsiJawaban as string[]) : [];
  const [pilihan, setPilihan] = useState(initialValue?.pilihan ?? "");
  const [alasan, setAlasan] = useState(initialValue?.alasan ?? "");

  function save(nextPilihan: string, nextAlasan: string) {
    if (nextPilihan) markAnswered(soal.id);
    const fd = new FormData();
    fd.set("soalId", String(soal.id));
    fd.set("value", nextPilihan);
    fd.set("reason", nextAlasan);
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
              defaultChecked={initialValue?.pilihan === opt}
              onChange={() => {
                setPilihan(opt);
                save(opt, alasan);
              }}
              className="size-4"
            />
            <Label htmlFor={`soal-${soal.id}-${opt}`}>{opt}</Label>
          </div>
        ))}
      </div>
      <Textarea
        placeholder="Alasan..."
        defaultValue={alasan}
        onChange={(e) => {
          setAlasan(e.target.value);
          save(pilihan, e.target.value);
        }}
        rows={3}
      />
    </div>
  );
}
