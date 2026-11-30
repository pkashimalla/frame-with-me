# Contract: Hire paths (direct + interest)

## Path B — Direct check

1. Studio selects named freelancer in job context (dates/role).
2. System creates `DirectCheck` `pending`.
3. Freelancer sees pending check with plain copy (“Studio wants to check if you can work…”).
4. **Accept** → `accepted` → affordance to talk (chat) → deposit when ready.
5. **Pass** / expire / withdraw → terminal; studio may choose another.

MUST NOT: Treat Accept as Confirmed hire without deposit rules.

## Path A — Interest pool

1. Studio opens interest for a job (invite set from Find crew / Favorites and/or matched talent bounds—not unbounded city blast).
2. Freelancers set `InterestSignal` `interested` for current `InterestRound`.
3. Studio opens Interested list (portfolio entry, no phone).
4. **Pick one** → that signal `picked`; others in round `not_selected` + notify; advance picked toward deposit.
5. **Pick none / Round 2** → close round; leftover interested → `not_selected`; open `round+1`.

MUST NOT: Use Instant first-accept-wins for this path.  
MUST NOT: Lock calendar on `interested` alone.

## Coexistence

- Same job SHOULD NOT have two simultaneous “picked” people.
- If direct check accepted and interest open, picking/confirming one path cancels the other for that talent with clear status.
