# Admin API contract (web only)

**Surface**: `apps/admin` only. Must **not** exist in `apps/mobile`.

## AuthZ

- Caller has `admin` role claim **or** email on allowlist
- All mutations use service role on server/edge — never expose service key to browser beyond SSR/server actions pattern
- Every mutation writes `AdminAction` audit row

## Operations

### Search users

`GET /admin/users?q=&limit=20&cursor=`

Returns safe fields: id, name, phone (masked except last 4 for ops — or full for allowlisted admins only), mode, suspended flag. Paginated.

### Suspend user

`POST /admin/users/{id}/suspend`  
Body: `{ "reason": "string (required)" }`

**Cascade** (atomic as practical):

1. Set `suspended_at` + reason  
2. Invalidate sessions / block Auth  
3. Remove from lookbook search  
4. Cancel open offers (`cancelled`)  
5. Audit `suspend`

### Force-cancel job

`POST /admin/jobs/{id}/force-cancel`  
Body: `{ "reason": "string (required)" }`

Sets job `cancelled`, ends offers, optional deposit `refund_flagged`. Audit `force_cancel`.

### Refund flag

`POST /admin/payments/{id}/refund-flag`  
Body: `{ "reason": "string" }`  

Marks ops follow-up; does not auto-payout in MVP. Audit `refund_flag`.

### Verify badge

`POST /admin/users/{id}/verify` / `unverify`  
Audit `verify` / `unverify`.

### Audit log

`GET /admin/audit?limit=20&cursor=`  
Filter by actor, action, target. No secrets/PII dumps in `meta`.
