# Quickstart: App Shell Navigation

**Feature**: `009-app-shell-nav`  
**Prereq**: `npm run mobile`; Android device/emulator.

## Scenario A — Fixed bottom bar (US1)

1. Login as Studio → home.
2. Scroll calendar content.
3. **Expect**: Bottom icon tabs stay visible; Home / Find crew / Favorites (etc.) work; More opens secondary actions.
4. Repeat as Freelancer with talent tabs.

## Scenario B — Avatar profile + logout (US2)

1. Tap top-left avatar.
2. **Expect**: Editable profile for role.
3. Log out → confirm.
4. **Expect**: OTP/login entry again.

## Scenario C — Messages + notifications (US3)

1. Tap Messages → chat/messages surface.
2. Tap Notifications → list or plain empty state.
3. **Expect**: No peer phone on rows.

## Scenario D — Labels

1. Cold read bottom labels in English.
2. **Expect**: Product words (Find crew / Favorites), not LinkedIn Job/Network.

## Gates

- Customer-perspective on A–C  
- Security-memory: logout via port; no phones on notifications
