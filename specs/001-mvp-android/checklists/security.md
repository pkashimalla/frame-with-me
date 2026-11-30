# Security checklist — 001 MVP (design lock)

**Purpose**: Confirm security requirements are specified before `/speckit-implement`  
**Created**: 2026-10-26  
**Feature**: [spec.md](../spec.md) §15 · [plan.md](../plan.md) · [contracts/](../contracts/)

Mark `[x]` when the **requirement is locked in design docs**. Runtime proof is in implementation tasks + `.specify/checklists/post-change-security-memory.md`.

## Design-specified controls

- [x] RLS enabled on all user tables — SEC-RLS-1; plan Security; `data-model.md` ownership; migrations in tasks
- [x] Talent search doesn’t leak phone until policy allows — SEC-PII-1; contracts/rest-api.md; phone reveal chat-first
- [x] OTP not logged — SEC-OTP-1; constitution §I; AuthPort contract
- [x] Razorpay webhook signature verified — SEC-PAY-1; PaymentPort + contracts/rest-api.md
- [x] Admin routes require admin role — SEC-ADM-1; contracts/admin-api.md; admin web only
- [x] Audit log for ban/cancel/refund — SEC-AUD-1; AdminAction in data-model.md
- [x] Storage buckets not publicly listable — SEC-STO-1; portfolio thumb-only lists
- [x] Env examples use placeholders only — SEC-ENV-1; plan + tasks T012
- [x] DPDP-oriented delete/export plan documented — spec §14

## Notes

- This checklist is a **spec/plan gate**, not a claim that RLS is already live in a database.
- Implementers must still satisfy each control in code and re-check via post-change security-memory checklist.
