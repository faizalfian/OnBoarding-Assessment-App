"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type QuizProgressValue = {
  total: number;
  answeredCount: number;
  isComplete: boolean;
  markAnswered: (soalId: number) => void;
};

const QuizProgressContext = createContext<QuizProgressValue | null>(null);

export function QuizProgressProvider({
  total,
  initialAnsweredIds,
  children,
}: {
  total: number;
  initialAnsweredIds: number[];
  children: React.ReactNode;
}) {
  const [answered, setAnswered] = useState<Set<number>>(() => new Set(initialAnsweredIds));

  const markAnswered = useCallback((soalId: number) => {
    setAnswered((prev) => {
      if (prev.has(soalId)) return prev;
      const next = new Set(prev);
      next.add(soalId);
      return next;
    });
  }, []);

  const value = useMemo<QuizProgressValue>(
    () => ({
      total,
      answeredCount: answered.size,
      isComplete: total > 0 && answered.size >= total,
      markAnswered,
    }),
    [total, answered, markAnswered]
  );

  return <QuizProgressContext.Provider value={value}>{children}</QuizProgressContext.Provider>;
}

export function useQuizProgress() {
  const ctx = useContext(QuizProgressContext);
  if (!ctx) {
    throw new Error("useQuizProgress must be used within a QuizProgressProvider");
  }
  return ctx;
}
