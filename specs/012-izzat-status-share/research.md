# Research: Izzat Status Share

**Feature**: `012-izzat-status-share` · **Date**: 2026-11-02

## R1 — In-app camera vs system camera only

**Decision**: Use **`expo-camera`** (`CameraView`) for On set / Click & share so the viewfinder lives inside the app. Use **`expo-image-picker`** for gallery. Do not rely on “open external Camera app only.”

**Rationale**: Spec FR-001 / US1 require an in-app path. Expo Camera matches Expo SDK 52 and permission plugins.

**Alternatives considered**:
- `expo-image-picker` `launchCameraAsync` only — simpler, but often hands off to system camera UI; weaker match to “in-app.”
- Custom native module — rejected (overkill).

## R2 — How to reach WhatsApp Status

**Decision**: After preview confirm, open the **OS share sheet** (`expo-sharing` for file URI and/or React Native `Share`) so the user picks WhatsApp → Status. **No** WhatsApp Cloud API / Business BSP in this feature.

**Rationale**: Spec FR-003; constitution §IV keeps provider messaging on NotificationPort — Status brag is user-initiated OS share, not push templates.

**Alternatives considered**:
- Deep-link `whatsapp://` status APIs — fragile, undocumented, not required.
- Auto-post via Cloud API — rejected (out of scope; wrong trust model).

## R3 — Money-off-Status enforcement

**Decision**: Domain builds `ProgramDayContext` from safe fields only (`placeCity`, `functionLabel`, `date`, `title` without amounts). `buildShareCaption(moment, ctx, localeKeyInputs)` + `assertShareTextHasNoMoney(text)` (regex/heuristics for ₹, Rs, INR, deposit, UPI, “paid”). UI never passes `rate`, `depositPending`, or payment copy into share adapters.

**Rationale**: Cultural hard rule from product; FR-005 / FR-010; testable in Jest without device.

**Alternatives considered**:
- Trust UI copy only — rejected (easy to regress when wiring seeds).
- Share after deposit with “locked” pride — **rejected** (India Status culture).

## R4 — Where entry points live

**Decision**: Primary CTAs on **calendar home** when the selected day has program(s) (and/or seeded “today”). Flow continues on **`/izzat-share`** with `moment` + `programId` (or serialized safe context) params. **Do not** add Status share CTA on `deposit.tsx` / payment success.

**Rationale**: US2 + US4 discoverability; FR-010; home already lists `STUDIO_PROGRAMS` per day.

**Alternatives considered**:
- Only on `job-dayboard` — weaker discoverability (dayboard is secondary today).
- Global tab “Share” — clutter; park.

## R5 — Demo “today’s program”

**Decision**: Add `izzatShareSeed` (or extend `homeCalendarSeed`) with a program whose `date` matches a documented demo “today” (align home default selected date or use a relative helper). Include `placeCity` e.g. Chennai for Going copy — **no** rate/deposit strings in shareable title.

**Rationale**: Spec assumes seed if live bookings sparse; SC-001 needs a happy path without real bookings.

## R6 — Media adapters (ports)

**Decision**: Thin ports in mobile: `captureStill()`, `pickStill()`, `shareStill(uri, message?)`. Implementations wrap expo-camera / image-picker / sharing. Domain stays pure (no Expo imports).

**Rationale**: Constitution §V; swap stubs in tests later.

## R7 — Video clips

**Decision**: **Out of scope** for 012 (FR-012). Photo only.

**Rationale**: Spec boundary; reduce permission/storage complexity.
