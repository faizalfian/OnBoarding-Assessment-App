"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { autosaveJawabanAction, submitSectionAction } from "@/actions/attempt";

type Props = {
  soal: { id: number };
  sectionId: number;
  alreadyConfirmed: boolean;
};

export function TugasFisikForm({ soal, sectionId, alreadyConfirmed }: Props) {
  const [pending, setPending] = useState(false);
  const [confirmed, setConfirmed] = useState(alreadyConfirmed);

  async function handleConfirm() {
    setPending(true);
    const fd = new FormData();
    fd.set("soalId", String(soal.id));
    fd.set("value", "TERKONFIRMASI_SUBMIT");
    const result = await autosaveJawabanAction({}, fd);
    if (result.error) {
      toast.error(result.error);
      setPending(false);
      return;
    }
    setConfirmed(true);

    const submitFd = new FormData();
    submitFd.set("sectionId", String(sectionId));
    await submitSectionAction({}, submitFd);
  }

  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border border-border p-6 text-center">
      <p className="text-lg">
        Selesaikan lembar tugas fisik yang telah diberikan, lalu konfirmasi di bawah.
      </p>
      <Button onClick={handleConfirm} disabled={pending || confirmed}>
        {confirmed
          ? "Terkonfirmasi"
          : pending
            ? "Mengonfirmasi..."
            : "Saya Telah Mengirimkan Lembar Jawaban"}
      </Button>
    </div>
  );
}
