"use client";

import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAutosave } from "@/hooks/use-autosave";

type Props = {
  soal: { id: number; pertanyaan: string; opsiJawaban: unknown };
  initialValue?: { pilihan: string; alasan: string };
};

export function OpsiBeralasanForm({ soal, initialValue }: Props) {
  const triggerAutosave = useAutosave();
  const options = Array.isArray(soal.opsiJawaban) ? (soal.opsiJawaban as string[]) : [];
  const [pilihan, setPilihan] = useState(initialValue?.pilihan ?? "");
  const [alasan, setAlasan] = useState(initialValue?.alasan ?? "");

  function save(nextPilihan: string, nextAlasan: string) {
    const fd = new FormData();
    fd.set("soalId", String(soal.id));
    fd.set("value", nextPilihan);
    fd.set("reason", nextAlasan);
    triggerAutosave(fd);
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
      <p className="font-medium">{soal.pertanyaan}</p>
      <RadioGroup
        defaultValue={initialValue?.pilihan}
        onValueChange={(value: string) => {
          setPilihan(value);
          save(value, alasan);
        }}
        className="flex flex-col gap-2"
      >
        {options.map((opt) => (
          <div key={opt} className="flex items-center gap-2">
            <RadioGroupItem value={opt} id={`soal-${soal.id}-${opt}`} />
            <Label htmlFor={`soal-${soal.id}-${opt}`}>{opt}</Label>
          </div>
        ))}
      </RadioGroup>
      <Textarea
        placeholder="Reason..."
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
