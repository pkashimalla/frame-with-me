# Implementation Plan: Izzat Status Share

**Branch**: _(unspecified — feature dir `012-izzat-status-share`)_ | **Date**: 2026-11-02 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/012-izzat-status-share/spec.md`  
**User ask**: Plan pending tasks — in-app camera + WhatsApp Status share for program life (Going / On set / Program complete); never money on Status

## Summary

Add **izzat Status share** on Android: from a program-day context, craft users get obvious **Going**, **On set (Click & share)**, and **Program complete** actions. **On set** opens an **in-app camera** (photo), preview with Share / Retake, then the **system share sheet** so they can post to WhatsApp Status. Gallery pick is the fallback. Domain helpers build **money-safe** captions/context (strip rates, deposit, UPI). No Status CTA on deposit/payment success. Demo seed supplies a “today’s program.” Photo-only; clips and voice hire stay out of scope.

## Technical Context

**Language/Version**: TypeScript 5.x · Expo SDK 52 · React Native 0.76 (Hermes)

**Primary Dependencies**: Expo Router, `expo-camera` (in-app capture), `expo-image-picker` (gallery), `expo-sharing` +/or RN `Share` (OS share sheet), `@frame-with-me/domain` (safe share helpers), `@frame-with-me/ui`, i18next, existing home calendar / program seeds

**Storage**: Local file URI for captured/picked still (cache dir); no new backend; optional demo seed only — no AsyncStorage required for MVP share

**Testing**: Jest for domain (`toProgramDayContext`, `buildShareCaption`, `assertShareTextHasNoMoney`); manual quickstart A–E; customer-perspective on program-day share

**Target Platform**: Android (Expo Go / emulator; camera permission on device preferred for real Status)

**Project Type**: Mobile UX + domain — `apps/mobile`, `packages/domain`; light UI if a share-moment strip is reusable

**Performance Goals**: Camera/preview mount only on demand; release large image refs on leave; do not load all programs for share — only selected/today context

**Constraints**: en/te/hi `t()`; ≥44 targets; no peer phones; no ₹/deposit/rate on share surfaces; no Status CTA on `deposit.tsx`; share never mandatory; NotificationPort/PaymentPort untouched; Android only

**Scale/Scope**: One share flow route + home/program entry points; 3 moments; photo + gallery; domain money-guard; i18n; seed “today”

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Plan evidence |
|---|---|---|
| §I Security & PII | PASS | No peer phones; camera on-demand; share payload excludes money/PII beyond user-chosen media + place/function; no OTP/payment logs |
| §II Memory / leaks | PASS | Unmount camera; clear preview URI refs; no new global image caches |
| §III Perceived speed | PASS | Dominant CTA; camera only after tap; seed today program |
| §IV Notification ports | PASS | Status via OS share — not NotificationPort / WhatsApp Cloud API |
| §V Separation of concerns | PASS | Domain owns money-safe context/caption; MediaCapture/Share adapters in mobile; UI thin |
| §VI Design system + i18n | PASS | Buttons/Screen reuse; all new labels en/te/hi |
| §VII Testing | PASS | Domain unit tests for money-guard + caption builders |
| §VIII Spec-driven | PASS | 012 owns izzat share; 010 spikes point here |
| §IX Customer-perspective | PASS | Required: find share &lt;3s; would put on Status; no money |
| §X Platform scope | PASS | Mobile Android; admin untouched |

**Gate result**: PASS — no violations.

### Post–Phase 1 re-check

Contracts lock: moments, money-off-Status, camera→preview→share sheet, gallery fallback, no deposit Status CTA. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/012-izzat-status-share/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── README.md
│   ├── share-moments.md
│   ├── money-off-status.md
│   └── media-share-flow.md
└── tasks.md             # via /speckit-tasks
```

### Source Code (touch points)

```text
packages/domain/src/
  share/                 # NEW: ProgramDayContext, ProgramShareMoment, buildShareCaption, assertShareTextHasNoMoney
  calendar/dayStatus.ts  # optional placeCity on StudioDayProgram (safe field only)
  index.ts               # exports
apps/mobile/app/
  home.tsx               # dominant share/moment entry when day has program(s)
  izzat-share.tsx        # NEW: moment picker → camera/gallery → preview → share
  deposit.tsx            # GUARD: do not add money Status CTA
apps/mobile/src/
  data/izzatShareSeed.ts # today/demo ProgramDayContext
  media/                 # CameraCaptureAdapter, GalleryPickAdapter, OsShareAdapter (ports)
  i18n/locales/en|te|hi.json
packages/ui/src/         # optional ShareMomentStrip / keep inline on home if simpler
apps/mobile/app.json     # camera / media library permission plugins
```

**Structure Decision**: Dedicated `/izzat-share` route for capture→preview→share keeps home thin. Domain owns **money-safe** text rules. Device camera/gallery/share stay behind small **adapters** in `apps/mobile/src/media/` (not domain). Prefer `expo-camera` for true in-app viewfinder; `expo-image-picker` for gallery; OS share sheet only (no WhatsApp Business API).

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Delivery approach (by story)

| Story | Delivery |
|---|---|
| **US1** Camera → Status | `/izzat-share` camera + preview + OS share; money-guard |
| **US2** Three moments | Going / On set / Complete entry + captions from safe context |
| **US3** Gallery | Image picker path into same preview/share |
| **US4** Discoverability | Home/program-day primary CTAs + i18n; customer gate |

## Phased work

| Phase | Outcome |
|---|---|
| S0 | Domain share helpers + tests; i18n keys; seed today’s program |
| S1 | `/izzat-share` camera → preview → share; permissions recovery |
| S2 | Wire Going / On set / Complete from home; no deposit Status CTA |
| S3 | Gallery fallback; quickstart + customer + security/memory gates |

## Risks

| Risk | Mitigation |
|---|---|
| Expo Go camera limits / permission prompts | Document device test; graceful deny → gallery |
| Accidental money leak from job title/rate in seed | Domain strip + unit tests; seed without ₹ strings |
| Share sheet without WhatsApp installed | Still success if sheet opens; caption remains money-safe |
| Large bitmap memory | Resize/compress before share if needed; unmount camera |

## Pending task theme (for `/speckit-tasks`)

Implement **012 only** — not 011 language remember, not Bol ke bharo, not 001 backend. Tasks should cover S0–S3 above and map to FR-001…FR-011 (FR-012 = explicit non-task).

---

## Implemented (code)

**Status**: Shipped (demo). See [`../IMPLEMENTATION.md`](../IMPLEMENTATION.md).

| Layer | Path |
|---|---|
| Domain | `packages/domain/src/share/` — captions + `assertShareTextHasNoMoney` |
| Route | `apps/mobile/app/izzat-share.tsx` — moment → camera/gallery → preview → OS share |
| Adapters | `apps/mobile/src/media/` — capture, gallery, OS share |
| Entry | `apps/mobile/app/home.tsx` — Going / Click & share / Program complete |
| Guard | `deposit.tsx` — no Status CTA |

**Control flow**: program day CTA → `/izzat-share?moment=` → capture|gallery → preview → system share sheet (WhatsApp Status). Never put ₹/deposit/rate in captions or UI copy.
