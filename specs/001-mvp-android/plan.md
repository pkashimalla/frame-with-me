# Implementation Plan: 001 MVP Android (+ Admin Web)

**Branch**: `master` (feature dir `001-mvp-android`) | **Date**: 2026-10-26 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-mvp-android/spec.md`

**Note**: Filled by `/speckit-plan`. Workflow per `.specify/templates/plan-template.md`.

## Summary

India-first Android marketplace (Expo + TypeScript) for studios to hire freelance photo/video crew via availability calendar, lookbook, ranked/instant offer queues, UPI deposit (Razorpay), chat, and reviews — with en/te/hi UI. Platform trust ops run on a **separate** Next.js admin web app. Backend is Supabase (Auth OTP, Postgres + RLS, Storage, Realtime). Domain logic lives in `packages/domain` behind ports for notifications and payments so providers stay swappable.

## Technical Context

**Language/Version**: TypeScript 5.x (strict) on Node 20+; Expo SDK current stable for Android

**Primary Dependencies**: Expo (React Native), Next.js (admin), Supabase JS, Razorpay, Expo Notifications / FCM, i18next + expo-localization, FlashList, Jest + RNTL

**Storage**: Supabase Postgres + RLS; Supabase Storage for portfolio media (thumbnails in list responses)

**Testing**: Jest for `packages/domain` (primary); React Native Testing Library for critical UI; Playwright for admin later; Maestro/Detox on Pixel later for J1/J2

**Target Platform**: Android (API 26+ via Expo); Admin web modern Chromium; no iOS in MVP

**Project Type**: Monorepo — mobile app + admin web + shared domain/packages + Supabase edge functions

**Performance Goals**: List page size ≤ 20; first paint with skeletons; crash-free sessions ≥ 99%; studio happy path ≤ 5 minutes

**Constraints**: No hardcoded user-facing strings (en/te/hi i18n); no admin tools in mobile; NotificationPort + PaymentPort required; no full-table UI loads; PII least-privilege; secrets only in env

**Scale/Scope**: Hyd pilot — ~40–60 studios, 200+ freelancers in 90 days; MVP screens covering J1–J3; ~6 delivery phases (P0–P5)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Evidence in plan |
|---|---|---|
| §I Security & PII | PASS | RLS, webhook signature verify, no phone reveal before rules, audit for admin, env-only secrets |
| §II Memory / leaks | PASS | Cursor pagination; Realtime subscribe only to active chat/offer; unsubscribe on leave |
| §III Perceived speed | PASS | FlashList, skeletons, thumbnail-only lookbook, page ≤ 20 |
| §IV Notification ports | PASS | `NotificationPort` + Fcm/WaMe adapters; templates as data |
| §V Separation of concerns | PASS | UI → hooks → domain use-cases → repositories → adapters; no Supabase in presentational UI |
| §VI Design system + i18n | PASS | `packages/ui` tokens/components; en/te/hi + Noto fonts |
| §VII Testing | PASS | Heavy domain unit tests for offer/availability/deposit/moderation |
| §VIII Spec-driven | PASS | Artifacts under `specs/001-mvp-android/`; tasks via `/speckit-tasks` |
| §IX Customer-perspective | PASS | Gate on every vertical slice; wireframes as UX floor |
| §X Platform scope | PASS | Android + admin web only; ranked/instant not open broadcast; Hyd first; UPI deposit |

**Gate result**: PASS — no unjustified violations. Complexity table empty.

### Post–Phase 1 re-check

Design artifacts (`research.md`, `data-model.md`, `contracts/`, `quickstart.md`) preserve ports, RLS, pagination, admin-web-only, and soft-suspend over hard-delete. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/001-mvp-android/
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/           # Phase 1
├── tasks.md             # Phase 2 (/speckit-tasks — already present)
└── checklists/
```

### Source Code (repository root)

```text
frame-with-me/
├── apps/
│   ├── mobile/                 # Expo Android (TS)
│   │   ├── app/ or src/screens/
│   │   ├── src/i18n/
│   │   ├── src/di/             # composition root
│   │   └── src/data/supabase/  # adapters only
│   └── admin/                  # Next.js admin web
├── packages/
│   ├── domain/                 # use-cases, state machines, ports
│   ├── ui/                     # design-system tokens + components
│   ├── notification/           # NotificationPort + Fcm/WaMe adapters
│   └── payments/               # PaymentPort + Razorpay adapter
├── supabase/
│   ├── migrations/
│   └── functions/              # offer-timer, razorpay-webhook
├── specs/
├── wireframes/
└── .specify/
```

**Structure Decision**: Monorepo with `apps/mobile` + `apps/admin` and shared `packages/*` per constitution §V and product dual-surface requirement. Supabase lives at repo root for migrations and edge functions.

## Complexity Tracking

> No constitution violations requiring justification.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Tech stack (locked)

| Layer | Choice | Notes |
|---|---|---|
| Mobile | Expo (RN) + TypeScript | Android only |
| Admin | Next.js + TypeScript | `apps/admin` only |
| Backend | Supabase | Auth OTP, Postgres, Storage, Realtime, RLS |
| Payments | Razorpay | Behind `PaymentPort` |
| Push | FCM via Expo Notifications | Behind `NotificationPort` |
| WhatsApp MVP | `wa.me` deep links | Swappable → Cloud API later |
| i18n | i18next + expo-localization | en / te / hi |
| Lists | FlashList + page cursors | Perf |
| Tests | Jest + RNTL (+ Playwright/admin later) | Domain coverage priority |

## Domain & ports

### Domain (`packages/domain`)
- `OfferQueueService` / ranked + instant machines
- `AvailabilityService` — open/busy + conflict + auto-busy
- `BookingConfirmService` — deposit → confirm → calendar lock
- `ModerationService` — suspend, force-cancel (admin)

### Ports
- `AuthPort`, `UserRepository`, `JobRepository`, `OfferRepository`
- `NotificationPort.send(templateId, locale, payload)`
- `PaymentPort.createDeposit(jobId, amountInr)`

### Adapters
- Supabase repositories; `WaMeNotificationAdapter`; `FcmPushAdapter`; `RazorpayPaymentAdapter`

## Data loading strategy

- Cursor pagination: `limit=20`, `cursor=…`
- Lookbook: metadata + thumbnail URL only
- Job lists: summary DTO; detail on open
- Realtime: active job chat / active offer only; unsubscribe on leave
- Images: progressive sizes + skeletons

## Security plan

- RLS: own rows + public talent cards; studios write own jobs
- Service role only on edge for admin + webhooks
- Razorpay webhook signature verification
- Admin: allowlisted emails or `admin` role claim
- Audit table for admin actions

## Testing strategy

| Layer | Focus |
|---|---|
| Domain unit | Offer machines, availability, deposit confirm, moderation |
| Repository | Mocked Supabase client contracts |
| UI | Button/Field/LookCard; offer accept |
| E2E (later) | Maestro/Detox on Pixel for J1/J2 |

Coverage goal: **high on `packages/domain`**.

## Local test → Pixel → Play

1. `npx expo start` (Expo Go / web optional)  
2. Android emulator  
3. USB Pixel + `expo start` or `expo run:android` (dev client for Razorpay)  
4. EAS preview APK  
5. Play internal track  

## Phased delivery

| Phase | Outcome |
|---|---|
| P0 | Monorepo, UI kit, auth+i18n, constitution gates |
| P1 | Profiles + calendar |
| P2 | Jobs + lookbook + queue offers |
| P3 | Deposit + chat + reviews + FCM/wa.me |
| P4 | Admin web moderation MVP |
| P5 | Hardening, tests, Hyd pilot |

## Risks

| Risk | Mitigation |
|---|---|
| Expo Go limits Razorpay | Dev client / `expo run:android` early |
| RLS mistakes | Contract tests + security checklist |
| Telugu layout overflow | Design tokens + Pixel QA |
| Notification swap pain | Ports from day one |
