"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { submitSectionAction } from "@/actions/attempt";
import { useQuizProgress } from "./quiz-progress-context";

type Props = {
  sectionId: number;
  deadlineTs: number | null; // epoch ms, computed on the server
  durasiMenit: number | null;
};

function format(ms: number) {
  const mm = String(Math.floor(ms / 60_000)).padStart(2, "0");
  const ss = String(Math.floor((ms % 60_000) / 1000)).padStart(2, "0");
  return `${mm}:${ss}`;
}

export function SectionTimer({ sectionId, deadlineTs, durasiMenit }: Props) {
  const { isComplete, answeredCount, total } = useQuizProgress();
  // Start null so server and client render the same HTML (no Date.now() during render).
  const [remaining, setRemaining] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const submittedRef = useRef(false);

  async function submit() {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    const fd = new FormData();
    fd.set("sectionId", String(sectionId));
    await submitSectionAction({}, fd);
  }

  useEffect(() => {
    if (deadlineTs == null) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const tick = () => {
      const left = Math.max(0, deadlineTs - Date.now());
      setRemaining(left);
      if (left <= 0) {
        clearInterval(id);
        submit();
      }
    };
    tick(); // paint the real value immediately, no 1s wait
    id = setInterval(tick, 1000);

    // Mobile browsers throttle/pause setInterval when the tab is hidden, the
    // screen locks, or the page is restored from the back/forward cache. Re-sync
    // from the wall clock whenever the page becomes visible/focused again so the
    // countdown never appears frozen.
    const resync = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", resync);
    window.addEventListener("focus", resync);
    window.addEventListener("pageshow", resync);

    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", resync);
      window.removeEventListener("focus", resync);
      window.removeEventListener("pageshow", resync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deadlineTs]);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-border bg-background p-4">
      {deadlineTs !== null ? (
        <span
          className={cn(
            "font-mono text-3xl font-bold tabular-nums",
            remaining !== null && remaining <= 60_000 && "text-destructive"
          )}
        >
          {/* Before the client effect runs, show full duration (deterministic, no Date.now in render) */}
          {format(remaining ?? (durasiMenit ?? 0) * 60_000)}
        </span>
      ) : (
        <span className="text-sm text-muted-foreground">Tidak ada batas waktu</span>
      )}
      <Button onClick={submit} disabled={submitting || !isComplete}>
        {submitting
          ? "Mengirim..."
          : isComplete
            ? "Kirim & Lanjutkan"
            : `Jawab semua pertanyaan (${answeredCount}/${total})`}
      </Button>
    </div>
  );
}
