# Spec → code implementation map

What each Spec Kit feature delivered in the repo, and how agents should extend it.

**Architecture detail**: [`docs/mobile-architecture.md`](../docs/mobile-architecture.md)  
**Constitution**: [`.specify/memory/constitution.md`](../.specify/memory/constitution.md)  
**Active pointer**: [`.specify/feature.json`](../.specify/feature.json)

---

## Feature status

| # | Feature | Spec tasks | Code status | Primary code |
|---|---|---|---|---|
| 001 | MVP Android | Partial (backend gaps open) | Demo UI + domain + stubs | `apps/mobile`, `packages/domain`, `supabase/` |
| 002 | Production mobile UI | Done | Shipped | `packages/ui`, studio/talent screens (now mostly via `/home`) |
| 003 | Creative dayboard | Done | Shipped | dayboard / conflict / craft signals |
| 004 | Calendar-first UX | Tasks stale (all open) | Largely superseded by 006–010 | `MonthCalendar`, `/hire-calendar` |
| 005 | Portfolio profiles | Done | Shipped | `/portfolio`, gear, social handoff |
| 006 | Plain calendar home | Done | Shipped | calendar-led home patterns |
| 007 | Logout / re-login | Done | Shipped | settings logout + OTP return |
| 008 | Dual-path hire + favorites | Done | Shipped | Favorites strip, direct check, interest |
| 009 | App shell nav | Done | Evolved by 013 | Shell header + tabs |
| 010 | Unified crew network | Done | Shipped | `/home`, Hire help + Find work, job parties, flavor |
| 011 | Remember language | Spec only | **Not done** — language still every cold start | `app/index.tsx` still starts on picker |
| 012 | Izzat Status share | Done | Shipped | `/izzat-share`, `src/media/*`, domain `share/` |
| 013 | Fix fixed tab bar | Done | Shipped | `ShellScreen`, flex `IconTabBar`, Stack `flex:1` |

---

## Guidelines when changing implemented features

1. **Do not reintroduce Studio vs Freelancer capability gates** (010). Flavor is display-only.  
2. **Bottom bar** must appear on Home, Calendar, and Offers (`ShellScreen` / `useShellTabs`). Do not use `position: absolute` for the tab bar without ensuring Stack `contentStyle.flex: 1` — absolute previously hid the bar off-screen on Calendar/Offers. Prefer **flex sibling** under a `flex:1` root.  
3. **Izzat share** must never put ₹ / deposit / rate / “got paid” on Status artifacts (domain `assertShareTextHasNoMoney`). No Status CTA on `deposit.tsx`.  
4. **Primary shell navigation** between Home / Calendar / Offers uses `router.replace`.  
5. **i18n**: new strings in en + te + hi only.  
6. **Ports**: payments/notifications/auth via `getContainer()`; camera/share via `src/media` adapters.  
7. After UI changes: customer-perspective gate. After any code: security/memory checklist.

---

## Control flow (happy paths)

### A. Cold start → home
`index` → language → OTP → optional flavor → `/home`

### B. Hire help
`/home` → Hire help → `/hire-calendar` → `/hire` → Find crew / Favorites / queue → offers → `/deposit` (hirer only)

### C. Find work
`/home` or tab Offers → `/offers` → accept/pass → booking/deposit as applicable

### D. Status share (program life)
`/home` (program day) → Going / Click & share / Program complete → `/izzat-share` → camera|gallery → preview → OS share sheet

### E. Shell tabs
Fixed bar: Home · Calendar · Offers · More (More opens sheet: hire, lookbook, favorites, language, portfolios, profile)

---

## Out of scope still (do not pretend shipped)

- Live Supabase phone OTP / Realtime chat / full Razorpay checkout  
- Remember-language (011)  
- Voice hire “Bol ke bharo”  
- Associations / elections  
- Removing optional Studio-brand flavor entirely (product still allows display flavor)  
