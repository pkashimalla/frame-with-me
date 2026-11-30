# Contract: Media → share flow

## Happy path (On set / Click & share)

1. User starts capture → request **camera** permission if needed.
2. In-app camera viewfinder → take still.
3. **Preview** screen: image + optional money-safe caption; actions **Share**, **Retake**, cancel/back.
4. Share → OS share sheet with image (and optional caption text).
5. User may pick WhatsApp Status; app MUST NOT auto-post.
6. Cancel share → remain on preview or return to job; booking unchanged.

## Gallery fallback

- From preview or permission-denied recovery: pick one image → same preview → share.
- Same money-off rules.

## Permissions

| Permission | When | Denied |
|---|---|---|
| Camera | First capture attempt | Plain i18n guidance; offer gallery if available; no crash |
| Media library | First gallery pick | Plain guidance; return |

## Adapters (mobile)

| Port method | Behavior |
|---|---|
| `captureStill()` | Returns local image URI or error |
| `pickStill()` | Returns local image URI or cancel |
| `shareStill(uri, message?)` | Opens OS share; resolves on dismiss |

Domain MUST NOT import Expo camera/share modules.

## Performance / memory

- Unmount camera on leaving capture.
- Prefer sharing a reasonably sized JPEG; avoid holding multiple full-res bitmaps in state.
