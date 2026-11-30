# Data Model: App Shell Navigation

**Feature**: `009-app-shell-nav` · **Date**: 2026-10-31

## Entities

### PrimaryTab

| Field | Meaning |
|---|---|
| `key` | Stable id (`home`, `lookbook`, `offers`, …) |
| `labelKey` | i18n key for short label |
| `icon` | Icon slot id |
| `route` | In-app destination |
| `role` | `studio` \| `talent` |

### MoreAction

| Field | Meaning |
|---|---|
| `key` | Stable id |
| `labelKey` | i18n key |
| `route` or `action` | Navigate or run (e.g. language) |

### ShellHeaderModel

| Field | Meaning |
|---|---|
| `avatarUrl` | Optional photo URL |
| `initials` | Placeholder when no photo |
| `messageBadge` | Optional unread count |
| `notificationBadge` | Optional unread count |

### NotificationItem

| Field | Meaning |
|---|---|
| `id` | Stable id |
| `title` | Plain title |
| `body` | Short body (no phone) |
| `createdAt` | Display time |
| `read` | Read flag |

## Rules

- Bottom primary tabs: product destinations only; max ~4–5 + More
- Badge display: clamp to `9+` when &gt; 9
- NotificationItem MUST NOT include peer phone by default
- Avatar tap always opens editable profile for current role

## Relationships

```text
Role → PrimaryTab* + MoreAction*
ShellHeaderModel → avatar → Profile screen → Logout
ShellHeaderModel → Messages → Chat
ShellHeaderModel → Notifications → NotificationItem*
```
