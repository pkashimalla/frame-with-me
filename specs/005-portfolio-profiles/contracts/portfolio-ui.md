# Contract: Portfolio UI

**Feature**: `005-portfolio-profiles` · Stories US1, US4

## Surfaces

| Screen | Audience | Must show | Must not |
|---|---|---|---|
| Studio portfolio / showcase | Studio (own) | Name, city, about, paged dummy thumbs | Peer phones; upload picker |
| Talent portfolio (own grid) | Talent | Paged dummy thumbs; link to edit profile | Upload picker (or coming-soon only) |
| Talent profile (edit) | Talent owner | Identity fields, gear editor, social fields, save | Admin tools |
| Talent public | Studio / reviewers | Identity summary, gear chips, social actions if set, paged thumbs | Edit controls; phone/email |

## Navigation

- Studio home / profile → studio portfolio  
- Talent home / profile → portfolio + talent-profile  
- Lookbook / roster card → `talent-public` with `userId`  
- Back: existing `useAppBack` safe-area pattern  

## Paging

- FlashList (or equivalent recycle list)  
- `pageSize` ≤ 20; load more on end-reach  
- Thumbnail URLs only; no full-res gallery pipeline  

## Empty / future

- Work grid never empty in demo seed (SC-001)  
- Native media upload: absent or single `portfolio.nativeMediaSoon` string — not a working picker  

## i18n

All chrome via `t()` — en / te / hi keys under `portfolio.*`, `gear.*`, `social.*`, `profile.*`.

## Acceptance hooks

- SC-001, SC-005, SC-006, SC-007  
- FR-001, FR-002, FR-003, FR-010, FR-011, FR-012, FR-013, FR-014  
