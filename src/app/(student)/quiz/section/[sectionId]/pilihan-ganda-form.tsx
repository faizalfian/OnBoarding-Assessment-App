"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useAutosave } from "@/hooks/use-autosave";

type Props = {
  soal: { id: number; pertanyaan: string; opsiJawaban: unknown };
  initialValue?: string;
};

export function PilihanGandaForm({ soal, initialValue }: Props) {
  const triggerAutosave = useAutosave();
  const options = Array.isArray(soal.opsiJawaban) ? (soal.opsiJawaban as string[]) : [];

  function handleChange(value: string) {
    const fd = new FormData();
    fd.set("soalId", String(soal.id));
    fd.set("value", value);
    triggerAutosave(fd);
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
      <p className="font-medium">{soal.pertanyaan}</p>
      <RadioGroup
        defaultValue={initialValue}
        onValueChange={handleChange}
        className="flex flex-col gap-2"
      >
        {options.map((opt) => (
          <div key={opt} className="flex items-center gap-2">
            <RadioGroupItem value={opt} id={`soal-${soal.id}-${opt}`} />
            <Label htmlFor={`soal-${soal.id}-${opt}`}>{opt}</Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}
