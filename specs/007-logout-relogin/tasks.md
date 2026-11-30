# Tasks: Logout and Re-login

**Input**: Design documents from `/specs/007-logout-relogin/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`  
**Tests**: Manual only (plan) — no automated test tasks unless added later  
**Organization**: US1 find Log out · US2 OTP again · US3 confirm cancel

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no incomplete dependencies)
- **[Story]**: [US1]–[US3] on user-story phases only
- Paths under `apps/mobile/`, `packages/domain/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Plain i18n keys for logout chrome (contracts/logout-labels.md)

- [X] T001 Add `auth.logout`, `auth.logoutConfirmTitle`, `auth.logoutConfirmBody`, `auth.logoutConfirmAction`, and `common.cancel` to `apps/mobile/src/i18n/locales/en.json`
- [X] T002 [P] Add matching logout/cancel keys to `apps/mobile/src/i18n/locales/te.json`
- [X] T003 [P] Add matching logout/cancel keys to `apps/mobile/src/i18n/locales/hi.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Confirm auth port/adapter ready before UI wiring

**⚠️ CRITICAL**: No user-story UI until this phase is complete

- [X] T004 Verify `signOut()` on `AuthPort` in `packages/domain/src/ports/AuthPort.ts` and that `DevAuthAdapter.signOut` clears session in `apps/mobile/src/data/DevAuthAdapter.ts` (no API change unless broken)
- [X] T005 Confirm DI exposes auth via `getContainer().auth` in `apps/mobile/src/di/container.ts` (same pattern as `AuthOtpScreen`)

**Checkpoint**: Foundation ready — Log out UI can call `signOut`

---

## Phase 3: User Story 1 — Find Log out (Priority: P1) 🎯 MVP

**Goal**: Studio and talent users can open settings and see a plain **Log out** control

**Independent Test**: From talent and studio home → Language/settings → Log out visible in ≤10s (quickstart A / D findability)

### Implementation for User Story 1

- [X] T006 [US1] Ensure talent home exposes Language/settings entry to `/settings-lang` in `apps/mobile/app/talent.tsx` (plain `t('lang.settingsTitle')` or clearer account label if needed)
- [X] T007 [P] [US1] Ensure studio home exposes Language/settings entry to `/settings-lang` in `apps/mobile/app/studio.tsx`
- [X] T008 [US1] Add **Log out** `Button` on `apps/mobile/app/settings-lang.tsx` using `t('auth.logout')` (handler may stub until US2/US3)
- [X] T009 [US1] Fix settings back fallback so talent is not forced to studio: pass `from` param when opening settings from homes and/or use `useAppBack` correctly in `apps/mobile/app/settings-lang.tsx` (+ push params from `talent.tsx` / `studio.tsx`)

**Checkpoint**: Log out is findable from both homes; back returns to correct role

---

## Phase 4: User Story 2 — After logout, OTP again (Priority: P1)

**Goal**: Confirmed logout clears session and lands on `/` login entry; Back cannot restore a live role home

**Independent Test**: Log out → confirm → language/OTP entry → verify OTP → role home (quickstart C); Back does not restore signed-in home

### Implementation for User Story 2

- [X] T010 [US2] On confirmed logout in `apps/mobile/app/settings-lang.tsx`, `await getContainer().auth.signOut()` then `router.replace('/')` (use stack dismiss/clear if Expo Router supports it so Back cannot reopen `/talent` or `/studio` authenticated)
- [X] T011 [US2] Ensure `apps/mobile/app/index.tsx` after replace presents language → OTP → role path (no blank dead end); user can complete OTP with existing `AuthOtpScreen`
- [X] T012 [US2] Manually verify Android Back from post-logout entry does not restore previous role home as signed-in (adjust navigation in `settings-lang.tsx` / index if needed per contracts/logout-entry.md)
- [X] T013 [US2] Customer-perspective pass for “leave and OTP again” from talent path (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: Full re-login loop works after logout

---

## Phase 5: User Story 3 — Safe confirmation (Priority: P2)

**Goal**: Cancelable confirm before session clear; Cancel leaves session intact

**Independent Test**: Log out → Cancel stays signed in on settings/home (quickstart B); Confirm proceeds to US2 path

### Implementation for User Story 3

- [X] T014 [US3] Wrap Log out in React Native `Alert.alert` on `apps/mobile/app/settings-lang.tsx` using `t('auth.logoutConfirmTitle'|'auth.logoutConfirmBody'|'auth.logoutConfirmAction'|'common.cancel')`; Cancel must not call `signOut`
- [X] T015 [US3] Ensure Confirm is the only path that invokes the US2 `signOut` + replace sequence in `apps/mobile/app/settings-lang.tsx`
- [X] T016 [US3] Customer-perspective pass for confirm clarity in en and one of te/hi (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: Accidental logout prevented; confirm copy plain

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Gates across stories

- [X] T017 Run manual walkthrough of `specs/007-logout-relogin/quickstart.md` scenarios A–E
- [X] T018 Complete `.specify/checklists/post-change-security-memory.md` (no OTP/phone/tokens in logout UI or logs)
- [X] T019 [P] Final customer-perspective sweep on studio + talent logout paths
- [X] T020 Confirm `AGENTS.md` active feature pointer remains `specs/007-logout-relogin/` (update if drifted)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Start immediately
- **Foundational (Phase 2)**: Depends on Setup keys optional but recommended before UI strings
- **US1 (Phase 3)**: Needs T001–T003 for labels; T004–T005 before wiring real signOut
- **US2 (Phase 4)**: Needs US1 Log out control (T008); ideally US3 confirm (T014) before claiming safe logout — implement T014 before or with T010 if shipping together
- **US3 (Phase 5)**: Can start after T008; must complete before polish if FR-009 is required for release
- **Polish (Phase 6)**: After US1–US3

### User Story Dependencies

```text
Setup (i18n) → Foundational (AuthPort)
                    ├─→ US1 (find Log out button)
                    │      └─→ US3 (Alert confirm) ─┐
                    │                              ├─→ US2 (signOut + replace /) 
                    └──────────────────────────────┘
Polish last
```

**Note**: Prefer implementing T014 (confirm) immediately before T010 so first logout never skips confirm.

### Parallel Opportunities

- T002 ∥ T003 after T001  
- T006 ∥ T007 after settings target known  
- T018 ∥ T019 after code complete  

### Within Each Story

- Labels before button  
- Button before confirm  
- Confirm before signOut + navigate  
- Customer gate before marking story done  

---

## Parallel Example: Setup + homes

```text
T001 en.json keys
# then:
T002 te.json
T003 hi.json
# after US1 starts:
T006 talent.tsx settings link
T007 studio.tsx settings link
```

## Parallel Example: After button exists

```text
T014 Alert confirm on settings-lang.tsx
T010 signOut + replace on confirm
```

---

## Implementation Strategy

### MVP First

1. Phase 1 i18n  
2. Phase 2 AuthPort check  
3. **US1** Log out visible + **US3** confirm + **US2** signOut/replace  
4. **STOP** — validate quickstart A–C  

### Incremental Delivery

1. US1 findability  
2. US3 + US2 safe exit to OTP  
3. Polish + studio parity (D) + te/hi (E)  

### Suggested MVP scope

**US1 + US2 + US3 together** (logout without confirm or without OTP return fails the user ask). Ship as one slice.

---

## Notes

- Call `AuthPort.signOut` — never UI-only navigation  
- `router.replace('/')` (clear stack) — not `back()` alone  
- No OTP/phone in logs or Alert body beyond plain “need OTP again”  
- Admin web untouched  
- After code: security-memory PASS/FAIL in reply  
- Commit only when user asks  
