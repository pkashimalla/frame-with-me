import { router, usePathname } from 'expo-router';

/**
 * Prefer stack back; if none, fall back to role home.
 */
export function useAppBack(
  fallback:
    | '/home'
    | '/studio'
    | '/talent'
    | '/studio-profile'
    | '/lookbook' = '/home',
) {
  const pathname = usePathname();

  return () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    // Avoid looping on home
    if (pathname === '/home' || pathname === '/studio' || pathname === '/talent') return;
    router.replace(fallback);
  };
}
