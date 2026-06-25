"use client";

import { Textarea } from "@/components/ui/textarea";
import { useAutosave } from "@/hooks/use-autosave";

type Props = {
  soal: { id: number; pertanyaan: string };
  initialValue?: string;
};

export function EssaiForm({ soal, initialValue }: Props) {
  const triggerAutosave = useAutosave();

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const fd = new FormData();
    fd.set("soalId", String(soal.id));
    fd.set("value", e.target.value);
    triggerAutosave(fd);
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
      <p className="font-medium">{soal.pertanyaan}</p>
      <Textarea defaultValue={initialValue} onChange={handleChange} rows={6} />
    </div>
  );
}
