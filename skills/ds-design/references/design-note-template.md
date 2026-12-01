---
title: "{Feature title} — design"
description: "{One line: what the user can now do on these screens}"
---

**Feature:** [{feature title}](/product/epics/{epic}/features/{feature}) · **Tool:** {Paper · Figma} · **Status:** {Draft · In review · Ready for build} · **Updated:** {YYYY-MM-DD} · **Owner:** Product Designer

## Design link

| Where | Link or name |
|---|---|
| File | {link — or the Paper file's name} |
| Page | {epic} / {feature} |
| Design system used | {design-system file name} · [handbook](/design-system) |

## Flow

```mermaid
flowchart LR
  A["{where the user starts}"] --> B["{step}"] --> C["{where it ends}"]
```

## Screens

| Screen | What the user does here | Covers | States drawn |
|---|---|---|---|
| {e.g. Alert settings} | {e.g. Turns alerts on and picks who gets them} | {e.g. Story 1 · AC-01, AC-02} | {e.g. Normal · Empty · Loading · Error} |

## States not drawn

| Screen | State | Why it is not needed |
|---|---|---|
| {e.g. Alert settings} | {e.g. Partial data} | {e.g. The form loads in one call — it is all or nothing} |

## Components

| Component | Existing or new | Notes |
|---|---|---|
| {e.g. Table} | {Existing — `@arise/ui`} | {e.g. Sticky header, right-aligned counts} |

## Open questions

| Question | For | Asked on |
|---|---|---|
| {e.g. AC-04 says "within 1 minute" — do we show a countdown?} | {PM · Architect · Design-system owner} | {YYYY-MM-DD} |
