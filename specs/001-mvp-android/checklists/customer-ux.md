# Customer UX checklist — 001 MVP (design lock)

**Purpose**: Confirm ease-of-use is designed (wireframe + spec) before implement  
**Created**: 2026-10-26  
**Feature**: [spec.md](../spec.md) §11 & §16 · `wireframes/index.html` · `.cursor/agents/customer-perspective.md`

Mark `[x]` when wireframe + spec acceptance cover the item. Device QA remains in tasks T039 / T051 / T073 / T078.

## Studio

- [x] Language choice before long forms — wireframe `#language` before register; spec J1 step 2; §16
- [x] “New call sheet” is the obvious primary action — wireframe `#studio-home` gel CTA `studio.newCall`
- [x] Lookbook shows work first, not spreadsheet rows — wireframe `#search` portfolio cards
- [x] Queue order understandable — wireframe `#queue` crew priority
- [x] Ranked vs Instant explained in plain language — wireframe `#offer-type`
- [x] Deposit amount visible before pay — wireframe `#deposit` shows ₹ amount; spec §11/§13
- [x] Errors localized and non-scary — spec §11; i18n keys required (NFR-I18N-1)

## Freelancer

- [x] Calendar open vs busy unmistakable (color + label) — wireframe `#calendar` avail/busy + copy
- [x] Offer countdown readable — offer inbox design in wireframe talent flows; spec J2
- [x] Accept / Pass are large and clear — wireframe offer actions; spec J2 accept
- [x] Bookings show deposit status simply — studio/talent cards show deposit paid/pending states

## Cross-cutting

- [x] te/hi fonts render without tofu (□) — wireframe loads Noto Sans Telugu/Devanagari; plan fonts
- [x] No dead ends; always a next step or back — wireframe back affordances; spec §16
- [x] Feels faster than hunting WhatsApp groups — spec §11 + J1 ≤ 5 min acceptance
- [x] Looks ≥ wireframe quality (cinema-set) — constitution §VI; wireframe is UX floor

## Notes

- Design review (customer-perspective against wireframes): **PASS** for pre-implement gate (2026-10-26).
- Re-run Customer Perspective Agent on real screens after each user-facing task; do not treat this file as runtime QA complete.
