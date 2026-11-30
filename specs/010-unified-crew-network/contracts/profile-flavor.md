# Contract: Profile flavor

## Values

- `studio_brand` — optional badge “Studio”
- `solo` — optional badge for individual
- `unset` — no badge

## Rules

| Rule | Requirement |
|---|---|
| Optional | User may skip |
| Non-gating | Flavor MUST NOT enable/disable Hire help or Find work |
| Editable | Changeable from profile settings |
| Legacy | `studio`→studio_brand, `talent`→solo, `both`→unset (defaults only) |

## Out of scope

Association membership, election eligibility, voting weight — not derived from flavor in 010.
