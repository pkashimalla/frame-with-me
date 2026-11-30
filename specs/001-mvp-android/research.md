# Research — 001 MVP Android

**Date**: 2026-10-26  
**Purpose**: Resolve Technical Context choices and integration patterns before contracts/data-model.

---

## R1 — Mobile framework

**Decision**: Expo (React Native) + TypeScript, Android-only MVP  

**Rationale**: Spec and platform docs already lock Android; Expo speeds OTP deep links, OTA previews (EAS), and shared TS with domain packages. Matches wireframe-driven UI iteration.  

**Alternatives considered**:
- Native Kotlin — slower dual UI (mobile + admin) sharing; higher hire cost
- Flutter — team/spec already oriented to Expo/RN and React admin

---

## R2 — Admin web framework

**Decision**: Next.js (App Router) + TypeScript in `apps/admin`  

**Rationale**: Separate deployable; easy allowlist auth middleware; shares TS types with `packages/domain`; SSR optional for empty for ops dashboards.  

**Alternatives considered**:
- Vite + React SPA — slightly simpler, but Next middleware/auth patterns better for admin gate
- Admin in mobile — **rejected** by constitution (§X / admin web only)

---

## R3 — Backend / BaaS

**Decision**: Supabase (Auth phone OTP, Postgres + RLS, Storage, Realtime, Edge Functions)  

**Rationale**: OTP + RLS + Realtime chat fits MVP speed; service role confined to edge for webhooks/admin; aligns with pagination and soft-suspend data principles.  

**Alternatives considered**:
- Custom Nest/Fastify + Postgres — more control, slower to ship Hyd pilot
- Firebase — weaker SQL/RLS story for ranked queues and audits

---

## R4 — Payments (India UPI)

**Decision**: Razorpay behind `PaymentPort`; ~25% day-rate deposit; confirm on paid webhook  

**Rationale**: India UPI coverage; signature-verified webhooks; amount shown before pay (customer-perspective). Expo Go often lacks native Razorpay → use **dev client** early.  

**Alternatives considered**:
- Cashfree / PayU — similar; Razorpay ecosystem familiarity
- Full escrow platform fee — deferred (FR-PAY-05 off for MVP)

---

## R5 — Notifications

**Decision**: `NotificationPort` with `FcmPushAdapter` (Expo Notifications) + `WaMeNotificationAdapter` (`wa.me` deep links); templates keyed by locale + event  

**Rationale**: Constitution §IV portability; WhatsApp Cloud API out of MVP scope but port keeps swap path.  

**Alternatives considered**:
- WhatsApp Cloud API day one — cost/BSP setup delay
- SMS-only — poor for Indian studio/freelancer habits vs WA

---

## R6 — Offer engines & timers

**Decision**: Domain state machines in `packages/domain`; expiry advanced by Supabase Edge Function cron/timer (`offer-timer`) writing through service role with audited transitions  

**Rationale**: Keep rules testable offline; avoid trusting client clocks; ranked invariant “one OFFERED at a time” enforced server-side.  

**Alternatives considered**:
- Client-only timers — race-prone, cheat-able
- Always-on worker VM — overkill for Hyd scale

---

## R7 — i18n & fonts

**Decision**: i18next + expo-localization; locales `en` / `te` / `hi`; Noto Sans Telugu & Devanagari; Latin display (Sora/Instrument) from wireframe  

**Rationale**: Spec NFR-I18N-1; te/hi layout risk mitigated by tokens + Pixel QA.  

**Alternatives considered**:
- react-intl — fine, but i18next common in Expo samples
- Auto-translate chat — out of scope

---

## R8 — List performance

**Decision**: FlashList + cursor pagination (`limit=20`); lookbook returns thumbnail URLs only  

**Rationale**: Constitution §II–III; avoids full roster memory.  

**Alternatives considered**:
- FlatList without cursors — fails at 200+ freelancers
- Offset pagination — brittle under inserts; cursor preferred

---

## R9 — Auth model

**Decision**: Phone OTP via Supabase Auth; roles `studio` | `talent` | `both` on profile row; admin separate claim/allowlist on web only  

**Rationale**: FR-AUTH; no admin surface in Android.  

**Alternatives considered**:
- Email-first — poor fit for India field crew
- Shared admin password in app — forbidden by constitution

---

## R10 — Monorepo tooling

**Decision**: npm or pnpm workspaces; packages `domain`, `ui`, `notification`, `payments`; mobile imports domain via workspace protocol  

**Rationale**: Single version of offer machines for mobile + admin + tests.  

**Alternatives considered**:
- Polyrepos — slower for MVP
- Copy-paste domain into apps — drifts state machines

---

## R11 — Testing priority

**Decision**: Near-complete unit coverage on offer/availability/deposit/moderation in `packages/domain`; pragmatic UI tests; E2E on Pixel later  

**Rationale**: Constitution §VII; highest bug risk is offer/deposit races.  

**Alternatives considered**:
- E2E-first — slower feedback before domain solid

---

## Resolved clarifications

| Former ambiguity | Resolution |
|---|---|
| Next.js vs Vite for admin | **Next.js** |
| Exact Expo SDK pin | Use current stable at scaffold time; pin in lockfile |
| Deposit % | **25%** of agreed day rate (spec open decisions) |
| Default offer mode | **Ranked** |
| Phone reveal | Chat first; reveal optional later (P1) |

No remaining **NEEDS CLARIFICATION** items for Phase 1 design.
