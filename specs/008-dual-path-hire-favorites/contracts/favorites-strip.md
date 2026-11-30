# Contract: Favorites and date strip

## Two-way favorites

- Studio may favorite/unfavorite freelancers → appear under Favorites.
- Freelancer may favorite/unfavorite studios → appear under their Favorites.
- Lists paginated; empty state points to Find crew (studio) or discovery (talent).

## Favorites strip

- Shown when a **date is selected** on calendar-led studio/talent (and hire date UI when applicable).
- Items = owner’s favorites (capped; overflow → Favorites screen).
- Tap item → show `DateAvailabilityHint` for that date in plain words (Free / Busy / Booked / Not sure).
- From hint, studio may start **direct check** when in hire context; talent may open studio profile when rules allow.

MUST NOT: Show peer phone on strip or hint.  
MUST NOT: Imply favorite = hired or locked day.
