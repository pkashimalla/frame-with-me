# Contract: Onboarding & home

## Post-auth

```text
Language → OTP verify → (optional flavor) → /home
```

MUST NOT:
- Fork forever into `/studio` vs `/talent` capability silos
- Require Studio selection to post a job
- Require Freelancer selection to accept work

MUST:
- Land on calendar-led **`/home`**
- Show **Hire help** and **Find work** as clear actions
- Map legacy role choices to `/home` if picker still briefly exists

## Home verbs

| Action | Opens |
|---|---|
| Hire help | Date/shoot-first hire flow (existing hire-calendar / call sheet entry) |
| Find work | Offers (+ empty guidance to mark free days) |

## Compat routes

| Route | Behavior |
|---|---|
| `/studio` | Redirect/replace → `/home` |
| `/talent` | Redirect/replace → `/home` |

## Labels

Craft English only for primary chrome (Find crew / Favorites / Hire help / Find work).  
MUST NOT use LinkedIn Job/Network as primary labels.
