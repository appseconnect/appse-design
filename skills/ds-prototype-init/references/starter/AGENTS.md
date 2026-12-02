# Prototype rules

This project shows designed features as clickable screens. It is not the product. Nothing
here talks to a real system.

## Rules

1. **Made-up data only.** No real customers, people, emails or keys. Use `example.com` for
   emails and links.
2. **No real API calls.** Every load and save goes through `src/lib/mock.ts`.
3. **Every screen works in four states:** full, empty, loading and error. Switch with the
   pill in the corner, or add `?mock=empty` to the address.
4. **Saves are faked.** Change a copy held in memory, or call `notSaved()`. A reload brings
   the first data back.
5. **Reuse first.** Look in `src/components/` before making a new component.
6. Always write **appse ai** — lowercase, with a space.

## Where things go

| What | Where |
|---|---|
| A screen | `src/app/{route}/page.tsx` |
| Parts used by one screen | `src/app/{route}/components/` |
| Parts used by many screens | `src/components/` |
| Types | `src/types/{name}.ts` — never inside a mock file |
| Mock data | `src/mocks/data/{name}.json` — shaped like the API response it stands for |
| Load and save functions | `src/mocks/{name}.ts` — the only place that reads the JSON |
| Mock helpers — do not change | `src/lib/mock.ts`, `src/lib/use-mock.ts`, `src/components/mock-state-switcher.tsx` |
| The list of prototyped features | `FEATURES` in `src/app/page.tsx` |

## The pattern

```ts
// src/mocks/alerts.ts
import { delay, mockLoad } from "@/lib/mock";
import data from "./data/alerts.json";
import type { Alert } from "@/types/alert";

let alerts: Alert[] = structuredClone(data.alerts);

export function getAlerts(): Promise<Alert[]> {
  return mockLoad(300, { full: () => alerts, empty: [] });
}

export async function addAlert(alert: Alert): Promise<void> {
  await delay();
  alerts = [...alerts, alert];
}
```

In a screen, load with `useMockLoad` from `@/lib/use-mock`. It loads again when the state is
switched, and tells the screen which of the four states to show:

```tsx
"use client";
import { useMockLoad } from "@/lib/use-mock";
import { getAlerts } from "@/mocks/alerts";

export default function AlertsPage() {
  const alerts = useMockLoad(getAlerts);
  if (alerts.status === "loading") return <AlertsSkeleton />;
  if (alerts.status === "error") return <AlertsError message={alerts.message} />;
  if (alerts.data.length === 0) return <AlertsEmpty />;
  return <AlertsTable alerts={alerts.data} />;
}
```

Start each new file with one line that says where it came from, for example
`// Feature: {epic}/{feature} · AC-01, AC-02`.

## Run and check

```
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```
