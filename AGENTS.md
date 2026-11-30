# Agent instructions — Frame With Me

## Spec-Driven Development (Spec Kit)

1. Constitution: `.specify/memory/constitution.md`  
2. Active feature: `.specify/feature.json` → `specs/013-fix-fixed-tabbar/`  
3. Order: constitution → spec → plan → tasks → implement → converge  
4. Cursor skills: `.cursor/skills/speckit-*/SKILL.md` (`/speckit-*`)

### Active feature

Pointer: `.specify/feature.json` → `specs/013-fix-fixed-tabbar/` (pin bottom shell tabs; Home · Calendar · Offers · More).

| Artifact | Role |
|---|---|
| `spec.md` | Fixed bottom tab bar; no scroll drift; primary shell keeps bar |
| `plan.md` | **ShellScreen** + flex-sibling `IconTabBar` (not absolute-only); `useShellTabs`; Stack `contentStyle.flex:1` |
| `tasks.md` | T001–T014 complete |

**Code map**: [`docs/mobile-architecture.md`](docs/mobile-architecture.md) · **Spec status**: [`specs/IMPLEMENTATION.md`](specs/IMPLEMENTATION.md)

Prior: `specs/012-izzat-status-share/` · `specs/011-remember-language/` · `specs/010-unified-crew-network/` · …

UX: Calendar-led home; Hire help + Find work; craft labels; en/te/hi. Izzat = program life Status, not pay brag. Tab bar stays on Home, Calendar, and Offers.

## Mandatory gates
- After code changes: `.specify/checklists/post-change-security-memory.md`  
- After UX changes: `.cursor/agents/customer-perspective.md`  

## Surfaces
- `apps/mobile` — Android (Expo) for craft users (hire + work)  
- `apps/admin` — Web for platform ops  
- Never put ban/refund admin tools in the mobile app  

## UX north star
`wireframes/index.html` + ShootWith.Me calendar clarity. **Home is calendar-led**; **Hire help** and **Find work** on one network; plain India English; **green = Accepted/Booked only**. Shell: fixed bottom icon tabs + profile/messages header.
