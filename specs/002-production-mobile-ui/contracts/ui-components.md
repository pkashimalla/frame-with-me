# UI component contracts (`packages/ui`)

All user-facing chrome uses these (or thin wrappers). Labels passed in MUST already be localized (`t(...)`).

## AppHeader

```ts
type AppHeaderProps = {
  title: string;           // localized
  showBack?: boolean;      // default true on non-root
  onBack?: () => void;     // router.back() or explicit parent
  rightSlot?: ReactNode;
};
```

**Must**: min 44pt back hit target; does not reset locale.

## EmptyState

```ts
type EmptyStateProps = {
  title: string;
  body?: string;
  actionLabel?: string;
  onAction?: () => void;
};
```

## ErrorBanner

```ts
type ErrorBannerProps = {
  message: string; // localized, no stack traces
};
```

## LookCard

```ts
type LookCardProps = {
  displayName: string;
  thumbUrl: string;
  roles: string[];
  dayRateInr: number;
  ratingAvg?: number;
  verified?: boolean;
  onPress: () => void;
};
```

**Must**: thumbnail-first layout; never accept/render peer phone.

## Existing (keep)

`Button`, `Field`, `Chip`, `Screen`, `Skeleton`, `TabBar`, `tokens` — extend styling toward wireframe; do not fork one-off buttons in screens.
