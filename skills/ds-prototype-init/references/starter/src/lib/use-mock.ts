"use client";

// Prototype-only: hooks for screens. `useMockLoad` gives a screen its data and its state.

import { useEffect, useState, useSyncExternalStore } from "react";
import { type MockState, getMockState, subscribeMockState } from "@/lib/mock";

/** The state every screen should show now: full, empty, loading or error. */
export function useMockState(): MockState {
  return useSyncExternalStore(subscribeMockState, getMockState, () => "full");
}

export type MockLoadResult<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: T };

/**
 * Runs a load function from `src/mocks/` and runs it again when the state is switched.
 * Pass a function that stays the same between renders — one from `src/mocks/`, or one
 * wrapped in `useCallback`.
 */
export function useMockLoad<T>(load: () => Promise<T>): MockLoadResult<T> {
  const state = useMockState();
  const [settled, setSettled] = useState<{
    state: MockState;
    load: () => Promise<T>;
    result: MockLoadResult<T>;
  } | null>(null);

  useEffect(() => {
    let live = true;
    load()
      .then((data) => {
        if (live) setSettled({ state, load, result: { status: "ready", data } });
      })
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : "Something went wrong";
        if (live) setSettled({ state, load, result: { status: "error", message } });
      });
    return () => {
      live = false;
    };
  }, [state, load]);

  if (settled && settled.state === state && settled.load === load) return settled.result;
  return { status: "loading" };
}
