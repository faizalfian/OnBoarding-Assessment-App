"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { submitSectionAction } from "@/actions/attempt";

type Props = {
  sectionId: number;
  startedAt: string; // ISO timestamp
  durasiMenit: number | null;
};

export function SectionTimer({ sectionId, startedAt, durasiMenit }: Props) {
  const deadline = durasiMenit ? new Date(startedAt).getTime() + durasiMenit * 60_000 : null;
  const [remaining, setRemaining] = useState<number | null>(
    deadline ? Math.max(0, deadline - Date.now()) : null
  );
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    setSubmitting(true);
    const fd = new FormData();
    fd.set("sectionId", String(sectionId));
    await submitSectionAction({}, fd);
  }

  useEffect(() => {
    if (!deadline) return;
    const interval = setInterval(() => {
      const left = Math.max(0, deadline - Date.now());
      setRemaining(left);
      if (left <= 0) {
        clearInterval(interval);
        submit();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, 1000);
    return () => clearInterval(interval);
  }, [deadline]);

  return (
    <div className="flex items-center justify-between rounded-lg border border-border p-4">
      {remaining !== null ? (
        <span className="font-mono text-sm">
          {String(Math.floor(remaining / 60000)).padStart(2, "0")}:
          {String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0")}
        </span>
      ) : (
        <span className="text-sm text-muted-foreground">No time limit</span>
      )}
      <Button onClick={submit} disabled={submitting}>
        {submitting ? "Submitting..." : "Submit & Continue"}
      </Button>
    </div>
  );
}
