# Implementation Plan: App Shell Navigation

**Branch**: _(unspecified — feature dir `009-app-shell-nav`)_ | **Date**: 2026-10-31 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/009-app-shell-nav/spec.md`  
**User ask**: LinkedIn/WhatsApp-like fixed bottom tabs with icons (keep product labels); More overflow; top-left avatar → editable profile + logout; top-right Messages + Notifications

## Summary

Upgrade **app chrome only**: a reusable **ShellHeader** (avatar left, messages + notifications right) and an **IconTabBar** (fixed, safe-area, icon+label, More sheet). Wire studio and talent main homes so content scrolls under a pinned bar. Reuse existing profile screens + `007` logout; Messages → existing chat; Notifications → new list/empty screen. Do not redesign calendar, hire, or portfolio content. Keep Find crew / Favorites wording—not LinkedIn Job/Network.

## Technical Context

**Language/Version**: TypeScript 5.x · Expo SDK 52 · React Native 0.76 (Hermes)

**Primary Dependencies**: Expo Router, `react-native-safe-area-context`, `@frame-with-me/ui` (extend TabBar / new shell components), i18next, existing auth logout path

**Storage**: Optional avatar URL from existing profile/portfolio seed; notification list seeded in-memory for demo; no new backend required for chrome MVP

**Testing**: Manual quickstart; customer-perspective on shell; no heavy domain logic (optional thin pure helpers for badge clamp only)

**Target Platform**: Android (emulator / Expo Go)

**Project Type**: Mobile UX — `apps/mobile` + `packages/ui`

**Performance Goals**: Shell mounts once per home; no full-list fetch for notifications beyond a small seed page

**Constraints**: en/te/hi `t()`; ≥44 hit targets; safe-area insets; no peer phones on notification rows; cinema-set tokens; Android only; constitution list discipline for any lists

**Scale/Scope**: ShellHeader, IconTabBar, MoreSheet, notifications screen, i18n; studio.tsx + talent.tsx layout; profile entry polish + logout affordance on profile

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Plan evidence |
|---|---|---|
| §I Security & PII | PASS | No phones on notification rows; logout via AuthPort |
| §II Memory / leaks | PASS | No new intervals; sheet dismiss cleanup |
| §III Perceived speed | PASS | Local/seeded notifications; icon assets lightweight |
| §IV Notification ports | PASS | Badge/list may use ports later; UI does not embed FCM SDK |
| §V Separation of concerns | PASS | Presentational shell in ui; screens compose |
| §VI Design system + i18n | PASS | Shell components + plain labels |
| §VII Testing | PASS | Manual + customer gate; optional badge util test |
| §VIII Spec-driven | PASS | Chrome-only; content features unchanged |
| §IX Customer-perspective | PASS | Required on studio + talent shell |
| §X Platform scope | PASS | Mobile only |

**Gate result**: PASS — no violations.

### Post–Phase 1 re-check

Contracts lock fixed bar, product tab labels, avatar→profile+logout, messages/notifications. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/009-app-shell-nav/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── README.md
│   ├── shell-chrome.md
│   └── shell-labels.md
└── tasks.md             # via /speckit-tasks
```

### Source Code (touch points)

```text
packages/ui/src/components/
  ShellHeader.tsx       # avatar left; message + bell right; optional badges
  IconTabBar.tsx        # fixed bottom; icon+label; active state; safe area
  MoreSheet.tsx         # simple action list overlay/sheet
  (evolve or wrap TabBar.tsx)
apps/mobile/app/
  studio.tsx            # ShellHeader + scroll body + IconTabBar
  talent.tsx            # same pattern
  notifications.tsx     # NEW: list or empty state
  studio-profile.tsx / talent-profile.tsx  # ensure edit + Log out visible
  chat.tsx              # Messages target (existing)
  settings-lang.tsx     # More menu entry
apps/mobile/src/
  i18n/locales/en|te|hi.json
  data/notificationsSeed.ts  # optional demo rows
  shell/tabConfig.ts         # studio vs talent primary tabs + more actions
```

**Structure Decision**: Shared UI shell components; role-specific tab config in mobile; no Expo Router tabs group required if current stack + fixed footer is enough (prefer minimal churn).

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Delivery approach (by story)

| Story | Delivery |
|---|---|
| **US1** Fixed icon tabs + More | IconTabBar + MoreSheet; studio/talent homes |
| **US2** Avatar → profile + logout | ShellHeader left; profile screens + logout CTA |
| **US3** Messages + Notifications | ShellHeader right; `/notifications`; chat route |

## Phased work

| Phase | Outcome |
|---|---|
| U0 | ShellHeader, IconTabBar, MoreSheet + i18n |
| U1 | Studio + talent homes use fixed shell |
| U2 | Profile avatar path + logout on profile |
| U3 | Notifications screen + message affordance |
| U4 | Quickstart + customer + security gates |

## Risks

| Risk | Mitigation |
|---|---|
| Tab bar scrolls away | Layout: column flex; Screen scroll only in middle; bar outside ScrollView |
| Too many bottom items | Cap primary tabs; dump rest into More |
| LinkedIn copy creep | Contract: Find crew / Favorites / etc. only |
| Double headers | Replace/suppress redundant Screen titles where ShellHeader owns chrome |
| Logout only in Language | Surface Log out on profile from avatar (007 behavior) |
