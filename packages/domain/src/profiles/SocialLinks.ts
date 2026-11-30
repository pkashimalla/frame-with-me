export type SocialKind = 'instagram' | 'youtube';

const IG_HOSTS = new Set(['instagram.com', 'www.instagram.com']);
const YT_HOSTS = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be']);

function parseUrl(raw: string): URL {
  try {
    return new URL(raw.startsWith('http://') || raw.startsWith('https://') ? raw : `https://${raw}`);
  } catch {
    throw new Error('invalid_social_url');
  }
}

/**
 * Normalize Instagram/YouTube input to canonical https URL, or undefined if cleared.
 * Throws `invalid_social_url` for non-allowlisted hosts / garbage.
 */
export function normalizeSocialLink(kind: SocialKind, input: string): string | undefined {
  const raw = input.trim();
  if (!raw) return undefined;

  if (kind === 'instagram') {
    const bare = raw.replace(/^@/, '');
    const looksLikeHandle =
      !raw.includes('/') &&
      !/^https?:/i.test(raw) &&
      !bare.toLowerCase().includes('instagram.com') &&
      /^[A-Za-z0-9._]{1,30}$/.test(bare);
    if (looksLikeHandle) {
      return `https://www.instagram.com/${bare}/`;
    }
    const url = parseUrl(raw);
    if (!IG_HOSTS.has(url.hostname.toLowerCase())) throw new Error('invalid_social_url');
    const user = url.pathname.split('/').filter(Boolean)[0];
    if (!user) throw new Error('invalid_social_url');
    return `https://www.instagram.com/${user}/`;
  }

  // youtube
  const ytBare = raw.replace(/^@/, '');
  const ytHandle =
    !raw.includes('/') &&
    !/^https?:/i.test(raw) &&
    !ytBare.toLowerCase().includes('youtube.com') &&
    !ytBare.toLowerCase().includes('youtu.be') &&
    /^[A-Za-z0-9._-]{1,50}$/.test(ytBare);
  if (ytHandle) {
    return `https://www.youtube.com/@${ytBare}`;
  }
  const url = parseUrl(raw);
  const host = url.hostname.toLowerCase();
  if (!YT_HOSTS.has(host)) throw new Error('invalid_social_url');
  if (host === 'youtu.be') {
    const id = url.pathname.split('/').filter(Boolean)[0];
    if (!id) throw new Error('invalid_social_url');
    return `https://www.youtube.com/watch?v=${id}`;
  }
  const path = url.pathname || '/';
  if (path === '/') throw new Error('invalid_social_url');
  return `https://www.youtube.com${path}${url.search}`;
}

export function parseInstagramUsername(httpsUrl: string): string | null {
  try {
    const u = new URL(httpsUrl);
    if (!IG_HOSTS.has(u.hostname.toLowerCase())) return null;
    return u.pathname.split('/').filter(Boolean)[0] ?? null;
  } catch {
    return null;
  }
}

export function isAllowedSocialUrl(kind: SocialKind, httpsUrl: string): boolean {
  try {
    return normalizeSocialLink(kind, httpsUrl) === httpsUrl || Boolean(normalizeSocialLink(kind, httpsUrl));
  } catch {
    return false;
  }
}
