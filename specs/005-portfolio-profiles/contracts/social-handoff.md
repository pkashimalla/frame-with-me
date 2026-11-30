# Contract: Social Handoff (Instagram / YouTube)

**Feature**: `005-portfolio-profiles` · Story US3  
Domain: `normalizeSocialLink` — see [research.md](../research.md) R3–R4

## Save (owner)

```ts
normalizeSocialLink('instagram' | 'youtube', input: string): string | undefined
// undefined = cleared
// throws invalid_social_url for non-allowlisted hosts / garbage
```

Allowed hosts only:

- Instagram: `instagram.com`, `www.instagram.com`  
- YouTube: `youtube.com`, `www.youtube.com`, `m.youtube.com`, `youtu.be`  

Bare handles OK → rewrite to canonical https.

## Open (viewer)

```ts
openSocial(kind: 'instagram' | 'youtube', httpsUrl: string): Promise<'opened_app' | 'opened_browser' | 'failed'>
```

1. Prefer native app URI when parseable and `canOpenURL`  
2. Else `Linking.openURL(httpsUrl)`  
3. Else return `failed` → UI shows `portfolio.socialOpenFailed`  

## UI rules

| Condition | Action UI |
|---|---|
| URL set | Show Instagram and/or YouTube control |
| URL missing | Hide that control (no dead button) |
| Tap | Call `openSocial`; never open non-IG/YT URL |

## Security

- Do not open arbitrary schemes from user input without allowlist re-check at open time  
- Do not log full tokens; URLs are profile PII — avoid verbose analytics payloads  

## Acceptance hooks

- SC-003, SC-004  
- FR-006, FR-007, FR-008, FR-009, FR-013  
