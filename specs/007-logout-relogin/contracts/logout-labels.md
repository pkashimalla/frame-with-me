# Contract: Logout labels (en / te / hi)

All user-visible logout chrome MUST use `t()` keys present in en, te, and hi.

## Required keys (suggested)

| Key | EN meaning (plain) |
|---|---|
| `auth.logout` | Log out |
| `auth.logoutConfirmTitle` | Log out? |
| `auth.logoutConfirmBody` | You will need phone OTP to sign in again. |
| `auth.logoutConfirmAction` | Log out |
| `common.cancel` | Cancel |

## Rules

- No “sign out of identity provider” jargon; prefer **Log out**.
- te/hi MUST match the same meaning (not literal English jargon).
- Settings title may stay “Language”; Log out is an additional action on that screen (or adjacent account section).
- Homes’ link to settings MUST remain plain (existing `lang.settingsTitle` or equivalent).
