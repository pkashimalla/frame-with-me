# Implementation Plan: Fix Fixed Bottom Tab Bar

**Branch**: _(feature dir `013-fix-fixed-tabbar`)_ | **Date**: 2026-11-03 | **Spec**: [spec.md](./spec.md)

**Input**: Pin Home · Calendar · Offers · More bottom bar; must not scroll/drift

## Summary

Keep `IconTabBar` as a **flex sibling** under a `flex:1` shell root (not `position: absolute` — absolute caused the bar to sit off-screen on Calendar/Offers when Stack lacked height). Shared `ShellScreen` + `useShellTabs` on Home / Calendar / Offers; Stack `contentStyle.flex: 1`; Hire / Find crew under More.

## Technical Context

**Language/Version**: TypeScript · Expo SDK 52 · RN 0.76  
**Primary Dependencies**: `@frame-with-me/ui` IconTabBar, Expo Router, safe-area insets  
**Storage**: N/A  
**Testing**: Manual scroll + tab switch; customer-perspective  
**Target Platform**: Android  
**Project Type**: Mobile UX polish  
**Constraints**: en/te/hi labels; ≥44 targets; no PII changes  

## Constitution Check

| Gate | Status |
|---|---|
| §I–III Security / memory / speed | PASS — no new listeners beyond More sheet; flex-sibling bar, no leak |
| §VI i18n + design system | PASS — reuse IconTabBar + existing keys |
| §IX Customer-perspective | PASS — required for shell chrome |
| §X Android | PASS |

## Source touch points (as shipped)

```text
apps/mobile/src/shell/ShellScreen.tsx       # flex:1 root → ScrollView + IconTabBar sibling
apps/mobile/src/shell/useShellTabs.tsx      # shared tabs + More sheet; router.replace
apps/mobile/src/shell/tabConfig.ts          # Home · Calendar · Offers · More
apps/mobile/app/_layout.tsx                 # Stack contentStyle: { flex: 1 }
apps/mobile/app/home.tsx                    # useShellTabs (+ optional ShellScreen patterns)
apps/mobile/app/calendar.tsx                # ShellScreen
apps/mobile/app/offers.tsx                  # ShellScreen
packages/ui/src/components/IconTabBar.tsx   # bar chrome + ICON_TAB_BAR_CONTENT_HEIGHT
```

## Control flow

```text
Primary tab tap → router.replace(/home|/calendar|/offers)
ShellScreen:
  View flex:1
    header
    ScrollView flex:1 minHeight:0   ← only content scrolls
    IconTabBar flexShrink:0         ← pinned; not position:absolute
```

**Do not** restyle the bar as `position: absolute` without Stack `flex:1` — that hid the bar off-screen on Calendar/Offers.

## Phases (done)

| Phase | Outcome |
|---|---|
| F0 | IconTabBar + height constant |
| F1 | useShellTabs + tabConfig + ShellScreen |
| F2 | Wire Home / Calendar / Offers (bar visible on all three) |
| F3 | Manual validate + security/memory note |

**Status**: Implemented — see [`../IMPLEMENTATION.md`](../IMPLEMENTATION.md) and [`../../docs/mobile-architecture.md`](../../docs/mobile-architecture.md).
