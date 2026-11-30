import { Linking } from 'react-native';
import {
  normalizeSocialLink,
  parseInstagramUsername,
  type SocialKind,
} from '@frame-with-me/domain';

export type OpenSocialResult = 'opened_app' | 'opened_browser' | 'failed';

/** Prefer native app when possible; always re-check allowlist before open. */
export async function openSocial(
  kind: SocialKind,
  httpsUrl: string,
): Promise<OpenSocialResult> {
  let canonical: string;
  try {
    const n = normalizeSocialLink(kind, httpsUrl);
    if (!n) return 'failed';
    canonical = n;
  } catch {
    return 'failed';
  }

  if (kind === 'instagram') {
    const user = parseInstagramUsername(canonical);
    if (user) {
      const appUrl = `instagram://user?username=${encodeURIComponent(user)}`;
      try {
        if (await Linking.canOpenURL(appUrl)) {
          await Linking.openURL(appUrl);
          return 'opened_app';
        }
      } catch {
        /* fall through to https */
      }
    }
  }

  if (kind === 'youtube') {
    try {
      const appUrl = canonical.replace(/^https:\/\//i, 'vnd.youtube://');
      if (await Linking.canOpenURL(appUrl)) {
        await Linking.openURL(appUrl);
        return 'opened_app';
      }
    } catch {
      /* fall through */
    }
  }

  try {
    const can = await Linking.canOpenURL(canonical);
    if (!can) return 'failed';
    await Linking.openURL(canonical);
    return 'opened_browser';
  } catch {
    return 'failed';
  }
}
