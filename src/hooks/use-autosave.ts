"use client";

import { useCallback, useEffect, useRef } from "react";
import { toast } from "sonner";
import { autosaveJawabanAction } from "@/actions/attempt";

const DEBOUNCE_MS = 2750; // midpoint of the 2.5-3s PRD requirement

export function useAutosave() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerAutosave = useCallback((formData: FormData) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      const toastId = toast.loading("Saving...");
      try {
        const result = await autosaveJawabanAction({}, formData);
        if (result.error) {
          toast.error(result.error, { id: toastId });
        } else {
          toast.success("Saved", { id: toastId, duration: 1500 });
        }
      } catch {
        toast.error("Connection lost", { id: toastId });
      }
    }, DEBOUNCE_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return triggerAutosave;
}
