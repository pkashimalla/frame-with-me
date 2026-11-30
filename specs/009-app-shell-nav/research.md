# Research: App Shell Navigation

**Feature**: `009-app-shell-nav` · **Date**: 2026-10-31

## Decision 1 — Chrome-only; keep product tab meanings

- **Decision**: Icons + fixed bar; labels stay Home / Find crew / Favorites / Calendar / Offers (role-specific). More for secondary.
- **Rationale**: User likes current UI content; wants LinkedIn/WhatsApp *pattern*, not LinkedIn nouns.
- **Alternatives considered**: Rename tabs to Job/Network — rejected (plain India English + product clarity).

## Decision 2 — Layout: flex column, bar outside scroll

- **Decision**: Root `View` column: ShellHeader → scrollable content (`flex:1`) → IconTabBar with safe-area bottom padding.
- **Rationale**: Spec FR-001; current TabBar inside/after Screen can feel detachable.
- **Alternatives considered**: Expo Router Tabs navigator — more churn; defer unless stack fights us.

## Decision 3 — Icons via simple Text/Unicode or design-system glyphs

- **Decision**: Start with lightweight icon slots (emoji-free prefer text glyphs or small vector/components in ui); cinema-set colors for active/inactive.
- **Rationale**: Avoid new font packs unless needed; ≥44 targets with label under icon.
- **Alternatives considered**: Full icon font library — optional later.

## Decision 4 — More = bottom sheet / action list

- **Decision**: `MoreSheet` modal or absolute panel listing Language, Portfolio, etc.
- **Rationale**: Familiar LinkedIn “More”; keeps primary bar ≤5 items.
- **Alternatives considered**: Navigate to a More hub screen — also OK; sheet is faster.

## Decision 5 — Avatar → existing profile routes + logout

- **Decision**: Studio avatar → `/studio-profile` (edit); talent → `/talent-profile`; ensure Log out button (reuse settings-lang logout or shared helper calling AuthPort.signOut + stack reset).
- **Rationale**: FR-004/005; avoid duplicate profile editors.
- **Alternatives considered**: New mega account screen — unnecessary.

## Decision 6 — Messages → `/chat`; Notifications → new `/notifications`

- **Decision**: Header message icon opens chat (or inbox if added later). Bell opens notifications list with seed/empty.
- **Rationale**: FR-006/007; chat already exists.
- **Alternatives considered**: Combined inbox — defer.

## Decision 7 — Badge clamp helper

- **Decision**: Optional pure `clampBadgeCount(n)` → `"" | "1"…"9" | "9+"` for header.
- **Rationale**: Edge case in spec; tiny domain/ui util.
- **Alternatives considered**: Always hide badges — OK for MVP if seed has zero.

## Open items resolved

| Topic | Resolution |
|---|---|
| LinkedIn labels? | No — product labels |
| Where is logout? | Profile from avatar (+ keep settings if desired) |
| Notifications data? | Seed/empty first |

## References

- Spec: [spec.md](./spec.md)
- Existing: `TabBar.tsx`, `studio.tsx`, `talent.tsx`, `settings-lang.tsx` logout
