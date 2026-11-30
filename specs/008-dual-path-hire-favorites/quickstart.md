# Quickstart: Dual-Path Hire and Favorites

**Feature**: `008-dual-path-hire-favorites`  
**Prereq**: `npm run mobile` from repo root; Android emulator/device.

## Scenario A — Direct check (US1)

1. Studio: Hire help → dates → Find crew → open a person → **Send check**.
2. Freelancer: Offers → accept check.
3. **Expect**: Talk/chat entry available; not auto-Confirmed until deposit rules.
4. Decline path: Pass → studio can choose another.

## Scenario B — Interest pick (US2)

1. Studio opens interest for a job; ≥2 seeded freelancers mark **I’m interested**.
2. Studio Interested list → review portfolio → **Pick this person**.
3. **Expect**: Picked advances; others **Not selected**; calendars of unpicked not locked.
4. Alternate: Pick none → **Try another round** → new interest round opens.

## Scenario C — Favorites strip (US3)

1. Studio favorites a freelancer; freelancer favorites a studio.
2. On home/hire calendar, select a date with known free/busy seed.
3. **Expect**: Bottom Favorites strip; tap shows Free/Busy/Booked plain label.
4. Chrome titles say **Find crew** / **Favorites**, not Lookbook/Roster.

## Scenario D — Instant not used for interest

1. From interest path, confirm UI does not say first-accept-wins.
2. Ranked/Instant screens may still exist elsewhere; interest flow stays pick-based.

## Gates

- Customer-perspective on A–C  
- Security-memory: no phones on lists/strip; notify via ports
