// Prototype-only: mock loading. Every load and save in this project goes through this file.

export const MOCK_STATES = ["full", "empty", "loading", "error"] as const;
export type MockState = (typeof MOCK_STATES)[number];

export const MOCK_ERROR_MESSAGE = "Prototype: mock error state";

const STORAGE_KEY = "prototype-mock-state";

let current: MockState = "full";
const listeners = new Set<() => void>();

function isMockState(value: string | null): value is MockState {
  return MOCK_STATES.includes(value as MockState);
}

export function getMockState(): MockState {
  return current;
}

export function setMockState(next: MockState): void {
  if (next === current) return;
  current = next;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage can be blocked. The state still works for this page.
  }
  listeners.forEach((listener) => listener());
}

export function subscribeMockState(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Reads the state from `?mock=` in the address, then from this browser tab. */
export function restoreMockState(): void {
  let saved: string | null = null;
  try {
    saved =
      new URLSearchParams(window.location.search).get("mock") ??
      window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    saved = null;
  }
  if (isMockState(saved)) setMockState(saved);
}

export function delay(ms = 400): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

type Branch<T> = T | (() => T);

function read<T>(branch: Branch<T>): T {
  return typeof branch === "function" ? (branch as () => T)() : branch;
}

/**
 * Stands in for a load from the API.
 * full → `full` · empty → `empty` · loading → never finishes · error → throws.
 */
export async function mockLoad<T>(
  ms: number,
  branches: { full: Branch<T>; empty: Branch<T> },
): Promise<T> {
  const state = current;
  if (state === "loading") return new Promise<T>(() => {});
  await delay(ms);
  if (state === "error") throw new Error(MOCK_ERROR_MESSAGE);
  return read(state === "empty" ? branches.empty : branches.full);
}

/** For a button whose save is not faked. Say so on screen with the text it returns. */
export function notSaved(action = "This"): string {
  return `Prototype: not saved. ${action} does nothing here.`;
}
