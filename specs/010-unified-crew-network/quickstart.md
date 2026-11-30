# Quickstart: Unified Crew Network

**Feature**: `010-unified-crew-network`  
**Prereq**: Expo Android running (`apps/mobile`); seeded hire/offers/deposit stubs from prior features.

## Scenario A — Onboarding lands on one home (US1)

1. Fresh open → language → OTP verify  
2. Confirm **no** permanent Studio-only vs Freelancer-only capability fork (optional flavor OK)  
3. Land on **calendar home**  
4. See **Hire help** and **Find work**  

**Pass**: Both actions visible/reachable within ~2 minutes of verify.

## Scenario B — Freelancer-hires-freelancer (US1 + US2)

1. As user A (solo flavor or former talent), tap **Hire help** → create need for a date  
2. Offer/check user B via Favorites or Find crew path  
3. As B, accept  
4. As A, see deposit amount and pay stub  

**Pass**: Completes without second account or “switch to studio mode.” Hirer=A, worker=B on job UI.

## Scenario C — Find work + self-hire block (US2 + US3)

1. From home, **Find work** → offers (or empty state teaching free days)  
2. Attempt to accept own posted job (seeded) → blocked with clear message  
3. Post a job → confirm hirer calendar **not** forced busy solely from post  

**Pass**: Find work works; self-hire blocked; post≠busy.

## Scenario D — Legacy routes + labels

1. Navigate `/studio` or `/talent` → ends on unified home  
2. Primary chrome still Find crew / Favorites (not Job/Network)  

**Pass**: Redirects + craft labels.

## Domain checks (optional CLI)

```bash
npm test -w @frame-with-me/domain -- --testPathPattern="(RoleSelection|jobPart|flavor|selfAccept|depositPayer)"
```

Expect pure helpers green after implement.

## Customer-perspective

Run `.cursor/agents/customer-perspective.md` for:
- Persona mainly hires  
- Persona mainly takes days  

Both on **same** home. Fail if either needs a tutorial for the two verbs.

## Out of scope smoke

Confirm no association / election / voting entry points shipped in 010 chrome.
