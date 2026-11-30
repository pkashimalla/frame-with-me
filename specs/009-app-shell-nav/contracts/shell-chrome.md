# Contract: Shell chrome

## Layout (main role homes)

```text
┌─────────────────────────────┐
│ [Avatar]     [Msg] [Bell]   │  ShellHeader (safe top)
├─────────────────────────────┤
│                             │
│   Scrollable page content   │  flex:1
│   (calendar, etc.)          │
│                             │
├─────────────────────────────┤
│ 🏠  …  🔍  …  ⭐  …  ⋯     │  IconTabBar (fixed, safe bottom)
└─────────────────────────────┘
```

## Bottom bar

- Fixed; does not scroll with content.
- Each primary item: icon + short label; active state clear.
- **More** opens overflow of secondary actions.
- Studio defaults: Home, Jobs (hire entry), Find crew, Favorites, More.
- Talent defaults: Home, Calendar, Offers, More (adjust if a fifth primary is needed—prefer More).

## Header

- Left: avatar/placeholder → profile edit for role.
- Profile includes **Log out** (confirm → AuthPort.signOut → reset to `/`).
- Right: Messages → chat entry; Notifications → `/notifications`.

## MUST NOT

- Use LinkedIn “Job/Network” as primary English labels.
- Put peer phones on notification rows.
- Mount primary IconTabBar on every nested editor (default: main tab roots only).
