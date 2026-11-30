# Mobile architecture — implemented code

**Audience**: agents and developers extending Frame With Me Android (Expo).  
**Source of truth for product rules**: `.specify/memory/constitution.md` + active feature under `specs/`.  
**Active feature pointer**: `.specify/feature.json`

---

## 1. Repo layout (what exists)

```text
frame-with-me/
├── apps/
│   ├── mobile/                 # Expo Router Android app (craft users)
│   │   ├── app/                # Routes (file-based)
│   │   ├── src/
│   │   │   ├── shell/          # Fixed tab bar, tabConfig, ShellScreen, useShellTabs
│   │   │   ├── data/           # Demo seeds (calendar, hire, izzat, parties)
│   │   │   ├── media/          # Camera / gallery / OS share adapters (012)
│   │   │   ├── hire/           # Favorites + direct-check store
│   │   │   ├── portfolio/      # Portfolio store
│   │   │   ├── profile/        # FlavorStore
│   │   │   ├── auth/           # Logout helpers
│   │   │   ├── di/container.ts # Composition root (Auth / Payment / Notification ports)
│   │   │   ├── i18n/           # en | te | hi
│   │   │   ├── screens/        # Onboarding screens (language, OTP, flavor)
│   │   │   └── navigation/     # useAppBack
│   │   └── app.json            # Expo plugins (camera, image-picker, fonts, …)
│   └── admin/                  # Next.js — bans/refunds (never in mobile)
├── packages/
│   ├── domain/                 # Pure TS use-cases + tests (offers, calendar, share, parties…)
│   ├── ui/                     # Design system (IconTabBar, MonthCalendar, Screen, …)
│   ├── payments/               # PaymentPort + DevPaymentAdapter
│   └── notification/           # FCM + wa.me adapters
├── specs/001…013/              # Spec Kit features (see IMPLEMENTATION.md)
├── supabase/                   # Migrations + edge stubs (backend still mostly demo)
└── wireframes/index.html       # UX north star
```

---

## 2. Layering (constitution §V)

```text
UI (app/*.tsx, screens)
    → hooks / stores (useShellTabs, HireFavoritesStore, …)
        → packages/domain (pure rules: parties, conflicts, share money-guard)
            → ports (AuthPort, PaymentPort, NotificationPort)
                → adapters in di/container.ts (DevAuth, DevPayment, FCM, wa.me)
```

**Rules**
- Screens must not import Supabase/Razorpay SDKs — only `getContainer()`.
- Domain must stay free of Expo / React Native imports.
- Device camera/gallery/share live in `apps/mobile/src/media/*` adapters.
- Admin moderation stays in `apps/admin`.

---

## 3. Control flow — app entry

```text
app/index.tsx
  1. LanguagePickerScreen     (always today — 011 remember-language not fully shipped)
  2. AuthOtpScreen            (DevAuthAdapter; OTP stub)
  3. FlavorSelectScreen       (optional Studio brand / Solo / Skip — display only)
  4. router.replace('/home')  # unified crew home (010)
```

Legacy `/studio` and `/talent` **redirect to `/home`**.

---

## 4. Control flow — shell (013)

Primary destinations share one fixed bottom bar:

| Tab | Route | Screen helper |
|---|---|---|
| Home | `/home` | `home.tsx` + `useShellTabs` |
| Calendar | `/calendar` | `ShellScreen` |
| Offers (Find work) | `/offers` | `ShellScreen` |
| More | sheet | Hire help, Find crew, Favorites, Language, Portfolio, Profile |

```text
Shell root (flex:1)
  ├─ header / title
  ├─ ScrollView (flex:1, minHeight:0)   ← content scrolls
  └─ IconTabBar (flexShrink:0)         ← does NOT scroll; not position:absolute
```

**Navigation**: primary tabs use `router.replace` so the bar is not lost in a stack.  
**Stack**: `app/_layout.tsx` sets `contentStyle: { flex: 1 }` so shell screens fill the viewport (FR-003a).

Secondary screens (deposit, chat, lookbook, hire-calendar, izzat-share, …) may omit the bar; Back returns to shell.

---

## 5. Control flow — hire & work (010 + 008)

```text
/home
  ├─ Hire help  → /hire-calendar → /hire → lookbook|roster|queue → offer-type → offer-status → /deposit
  ├─ Find work  → /offers (accept/pass; deposit payer = hirer)
  ├─ Favorites strip → direct check
  └─ Status share (012) → /izzat-share (Going | On set | Program complete)
```

Domain guards:
- `assertNotSelfAccept`, `assertDepositPayer`, `resolveJobParties`
- Share captions: `assertShareTextHasNoMoney` (never ₹/deposit on Status)

---

## 6. i18n

- All user-facing chrome via `t('…')` keys in `apps/mobile/src/i18n/locales/{en,te,hi}.json`
- No hardcoded English in new UI
- User-typed chat/job notes stay untranslated

---

## 7. Demo vs production

| Concern | Today | Target |
|---|---|---|
| Auth | `DevAuthAdapter` | Supabase phone OTP |
| Payments | `DevPaymentAdapter` | Razorpay + webhook HMAC |
| Data | Seeds under `src/data/` | Supabase repos + RLS |
| Push | FCM adapter stub | Real device tokens |

Open production gaps remain listed in `specs/001-mvp-android/tasks.md` (open CRITICAL items).

---

## 8. Gates after every code change

1. `.specify/checklists/post-change-security-memory.md` → report PASS/FAIL  
2. User-facing UX → `.cursor/agents/customer-perspective.md`  
3. Prefer updating `spec.md` / `plan.md` / `tasks.md` when behavior changes  
