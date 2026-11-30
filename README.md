# Frame With Me

Android-first marketplace for Indian photography crews — **one network**: anyone can post a shoot need (**Hire help**) and anyone can pick work (**Find work**). Home is **calendar-led**. Admin ban/refund tools stay on **web only**.

| Surface | Path | Role |
|---|---|---|
| Mobile (Expo) | `apps/mobile` | Crew: hire + take work |
| Admin (Next.js) | `apps/admin` | Platform ops |
| Domain | `packages/domain` | Pure TypeScript use-cases |
| UI kit | `packages/ui` | Shared React Native primitives |
| Backend | `supabase/` | Schema + RLS migrations |

UX north star: `wireframes/index.html` + ShootWith.Me calendar clarity. **Green = Accepted/Booked only.** Plain India English; UI strings via `t()` (en / te / hi).

---

## What’s implemented (mobile demo)

Shipped against Spec Kit features **001–010, 012–013** (demo seeds / ports; production backends still stubbed where noted).

| Area | Behavior |
|---|---|
| **Onboarding** | Language → phone OTP (dev adapter) → optional profile flavor → `/home` |
| **Home** | Calendar month + day list; Hire help / Find work; program-day Status actions |
| **Shell** | Fixed bottom tabs Home · Calendar · Offers · More; header Messages + Profile |
| **Hire help** | Calendar → need → Find crew / Favorites / interest → offers → deposit (hirer) |
| **Find work** | Offers list; accept / pass; booking / dayboard |
| **Portfolio** | Public + edit; gear; Instagram/YouTube open externally |
| **Izzat Status share** | In-app camera/gallery → preview → WhatsApp Status; **no ₹ on Status** |
| **i18n** | English, Telugu, Hindi |
| **Admin web** | Users / jobs / refunds / audit shells |

**Not done yet:** remember last language on cold start (spec `011`); live Supabase OTP/Realtime; full Razorpay; voice hire.

**Code map + control flow:** [`docs/mobile-architecture.md`](docs/mobile-architecture.md)  
**Spec ↔ code status:** [`specs/IMPLEMENTATION.md`](specs/IMPLEMENTATION.md)

---

## Repo layout

```
apps/mobile/          Expo Router Android app
  app/                Routes (/, /home, /calendar, /offers, …)
  src/shell/          Tab bar, ShellScreen, More sheet
  src/media/          Camera + OS share adapters (izzat)
  src/data/           Demo seeds
  src/i18n/           Locale JSON
packages/domain/      Booking, hire, share (money-off-Status), ports
packages/ui/          MonthCalendar, IconTabBar, …
supabase/migrations/  Postgres + RLS
specs/NNN-*/          Spec Kit: spec → plan → tasks
.specify/             Constitution, feature pointer, checklists
```

**Layering:** UI screens → domain use-cases → repository ports → adapters (`getContainer()`). Never put payments/notifications/ban tools in mobile UI without ports; admin stays web.

---

## Control flow (short)

1. **Cold start:** `index` → language → OTP → optional flavor → `/home`  
2. **Hire help:** home → hire calendar → hire → find crew / favorites → offers → deposit  
3. **Find work:** home or Offers tab → offers → accept/pass  
4. **Status share:** program day CTAs → `/izzat-share` → capture → OS share  
5. **Tabs:** Home / Calendar / Offers replace routes; bar is a **flex sibling** under `ShellScreen` (not absolute-only)

Details: [`docs/mobile-architecture.md`](docs/mobile-architecture.md).

---

## Run locally

```bash
# Root install (workspaces)
npm install

# Mobile
cd apps/mobile
npx expo start

# Admin
cd apps/admin
npm run dev
```

Copy `apps/mobile/.env.example` / `apps/admin/.env.example` as needed. Demo auth does not require a live Supabase project.

---

## Spec-driven development

1. Read [`.specify/memory/constitution.md`](.specify/memory/constitution.md)  
2. Active feature: [`.specify/feature.json`](.specify/feature.json) → under `specs/`  
3. Order: constitution → specify → plan → tasks → implement → converge  
4. Cursor skills: `.cursor/skills/speckit-*/SKILL.md` (`/speckit-*`)

Completed product tracks (high level): calendar home, logout, dual-path hire + favorites, app shell, **unified crew network (010)**, **izzat Status share (012)**, **fixed tab bar (013)**.

After code changes: complete `.specify/checklists/post-change-security-memory.md`. After UX: `.cursor/agents/customer-perspective.md`.

---

## Principles (constitution)

1. Security & user data safety  
2. Memory efficiency / no leaks  
3. On-demand loading & perceived speed  
4. Separation of concerns (UI → use-cases → repositories → adapters)  
5. Reusable design-system UI + en/te/hi i18n  
6. Tests for domain logic  

Hard rules: admin = web only; no hardcoded user-facing strings; paginate lists; Status share never shows money.  
