# Navigation contract

## Roots (no Back)

- Onboarding: language, auth, role (linear forward)
- Role homes: `studio-home`, `talent-home`

## Non-roots (Back required)

All other routes in [data-model.md](../data-model.md) RouteNode table with `Root? = no`.

**Behavior**:

1. Visible Back in `AppHeader`
2. Invokes `router.back()` when history exists; otherwise navigates to role home
3. Must not clear locale or force re-login
4. Android system back should match header Back semantics where possible

## Forbidden

- Screens with only system back and blank chrome
- Nested screens that `replace` in a way that traps the user with no escape
- Admin / ban / refund routes under `apps/mobile`
