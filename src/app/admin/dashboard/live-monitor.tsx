"use client";

import { useEffect, useState } from "react";
import { getInProgressAttemptsAction } from "@/actions/quiz";

type Attempt = Awaited<ReturnType<typeof getInProgressAttemptsAction>>[number];

function formatDuration(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function LiveMonitor() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let active = true;

    async function refresh() {
      const rows = await getInProgressAttemptsAction();
      if (active) setAttempts(rows);
    }

    refresh();
    const dataInterval = setInterval(refresh, 7000);
    const clockInterval = setInterval(() => setNow(Date.now()), 1000);

    return () => {
      active = false;
      clearInterval(dataInterval);
      clearInterval(clockInterval);
    };
  }, []);

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold">Pengerjaan langsung</h2>
      <div className="mt-3 flex flex-col gap-2">
        {attempts.length === 0 && (
          <p className="text-muted-foreground">Belum ada yang mengerjakan kuis saat ini.</p>
        )}
        {attempts.map((a) => {
          const elapsedMs = a.startedAt ? now - new Date(a.startedAt).getTime() : 0;
          const remainingMs = a.durasiMenit ? a.durasiMenit * 60_000 - elapsedMs : null;
          return (
            <div
              key={a.pengerjaanId}
              className="flex items-center justify-between rounded-lg border border-border p-3"
            >
              <div>
                <span className="font-medium">{a.siswaNama || "(tanpa nama)"}</span>
                <span className="ml-2 text-sm text-muted-foreground">
                  {a.kuisJudul} · {a.sectionJudul}
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                Berlalu {formatDuration(elapsedMs)}
                {remainingMs !== null && ` · Sisa ${formatDuration(remainingMs)}`}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
