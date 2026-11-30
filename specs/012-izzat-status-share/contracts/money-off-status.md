# Contract: Money off Status

## Hard rules

1. Shared image overlays, captions, and share `message` MUST NOT contain:
   - Currency amounts or symbols (₹, Rs, INR, …)
   - “deposit”, “UPI”, day rate, “got paid”, “payment”, “locked ₹…”
2. `ProgramDayContext` MUST NOT carry deposit/rate/payment fields.
3. **`deposit.tsx` and payment-success UI MUST NOT** add an izzat/Status share CTA that implies money received or locked for Status bragging.
4. Job titles in seeds used for share MUST be free of money tokens (or stripped before caption).

## Verification

- Domain unit tests: positive captions (Going/Chennai, On set/Haldi, Complete) pass; strings with ₹ / deposit fail.
- Manual: preview before share sheet shows no money (quickstart).
- Grep guard: no new Status share button on `apps/mobile/app/deposit.tsx`.
