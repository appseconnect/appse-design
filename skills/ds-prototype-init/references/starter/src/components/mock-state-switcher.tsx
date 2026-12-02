"use client";

// Prototype-only: the pill in the corner that switches every screen between its states.

import { useEffect } from "react";
import { MOCK_STATES, type MockState, restoreMockState, setMockState } from "@/lib/mock";
import { useMockState } from "@/lib/use-mock";

const LABELS: Record<MockState, string> = {
  full: "Full",
  empty: "Empty",
  loading: "Loading",
  error: "Error",
};

export function MockStateSwitcher() {
  const state = useMockState();

  useEffect(() => {
    restoreMockState();
  }, []);

  return (
    <div
      role="group"
      aria-label="Prototype data state"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-1 rounded-full border border-neutral-300 bg-white p-1 text-xs shadow-md dark:border-neutral-700 dark:bg-neutral-900"
    >
      <span className="px-2 text-neutral-500 dark:text-neutral-400">Mock</span>
      {MOCK_STATES.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={state === option}
          onClick={() => setMockState(option)}
          className={
            state === option
              ? "rounded-full bg-neutral-900 px-2.5 py-1 font-medium text-white dark:bg-white dark:text-neutral-900"
              : "rounded-full px-2.5 py-1 text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800"
          }
        >
          {LABELS[option]}
        </button>
      ))}
    </div>
  );
}
