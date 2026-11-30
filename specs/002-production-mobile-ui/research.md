# Research — 002 Production-Grade Mobile UI

**Date**: 2026-10-27  
**Purpose**: Lock UI approach for wireframe parity without inventing a new stack.

---

## R1 — Visual source of truth

**Decision**: Treat `wireframes/index.html` as the acceptance bar (cinema-set: void/ink/gel/bone, Instrument/Sora + Noto te/hi).  

**Rationale**: Spec and constitution already mandate wireframe parity or better; avoids a separate redesign cycle.  

**Alternatives considered**: New Material Design skin — rejected (breaks brand north star).

---

## R2 — Navigation pattern

**Decision**: Expo Router stacks + explicit `AppHeader` with Back on all non-root routes; role homes as roots with optional `TabBar` matching wireframe tabs.  

**Rationale**: Current failure mode is missing Back chrome; system Android back alone fails ease-of-use.  

**Alternatives considered**: React Navigation nested drawers — heavier than needed for MVP trees.

---

## R3 — List performance

**Decision**: FlashList for lookbook, jobs, offers, portfolio thumbs; page size 20; `Skeleton` while loading.  

**Rationale**: Constitution §II–III; portfolio-first cards need recycling.  

**Alternatives considered**: ScrollView + map — fails at 200+ freelancers.

---

## R4 — Design system extension vs screen one-offs

**Decision**: Add reusable primitives to `packages/ui` (`AppHeader`, `EmptyState`, `ErrorBanner`, `LookCard`, `StatStrip` if needed); screens compose them.  

**Rationale**: Constitution §VI; prevents style drift.  

**Alternatives considered**: Copy-paste styles per screen — rejected.

---

## R5 — Data during UI rebuild

**Decision**: Keep DevAuth / DevPayment / seeded lookbook for local demo; UI must still expose full flows.  

**Rationale**: Spec assumptions; unblocks Pixel QA without blocking on Supabase/Razorpay.  

**Alternatives considered**: Block UI until live backends — slows trust validation of UX.

---

## R6 — i18n on Hermes

**Decision**: Keep `compatibilityJSON: 'v3'`; all new strings as keys in en/te/hi JSON.  

**Rationale**: Already required after Expo Go Intl gaps; avoids PluralRules errors.  

**Alternatives considered**: Intl polyfill — optional later; v3 is sufficient for MVP chrome.

---

## R7 — Customer gate

**Decision**: Run `.cursor/agents/customer-perspective.md` after studio home/lookbook/deposit and talent calendar/offers.  

**Rationale**: Spec SC-003 and constitution §IX.  

**Alternatives considered**: Engineer-only visual QA — insufficient for ease-of-use.

---

## Resolved clarifications

No **NEEDS CLARIFICATION** items remain for this UI plan.
