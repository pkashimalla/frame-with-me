# Quickstart: Logout and Re-login

**Feature**: `007-logout-relogin`  
**Prereq**: Expo mobile running (`npm run mobile` from repo root); Android emulator or device.

## Scenario A — Find Log out (talent)

1. Complete language → OTP (`123456` in dev) → choose **Freelancer**.
2. On talent home, open **Language** / settings.
3. **Expect**: **Log out** visible without scrolling forever or asking for help.

## Scenario B — Cancel keeps session

1. From settings, tap **Log out**.
2. Tap **Cancel** on confirm.
3. **Expect**: Still on settings; Back returns to talent home; still signed in (calendar home works).

## Scenario C — Confirm → OTP again

1. Tap **Log out** → confirm.
2. **Expect**: Land on entry (`/` — language and/or phone OTP), not talent calendar.
3. Enter phone, send OTP, verify `123456`, pick Freelancer or Studio.
4. **Expect**: Correct role home loads.
5. Press Android Back from early entry steps if possible — **Expect**: do **not** land on previous role home as signed-in.

## Scenario D — Studio path

1. Login as **Studio**, open Language/settings, Log out → confirm.
2. **Expect**: Same as C (OTP entry available).
3. Re-login as Studio → studio calendar home.

## Scenario E — Language after logout

1. Set **te** or **hi** before or on settings, then Log out.
2. **Expect**: Logout confirm and Log out label are localized; post-logout chrome not English-only if locale was te/hi.

## Gates

- Customer-perspective: `.cursor/agents/customer-perspective.md` on logout path  
- Security-memory: `.specify/checklists/post-change-security-memory.md` (no OTP/phone in logs)
