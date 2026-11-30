import { normalizeSocialLink, parseInstagramUsername } from '../SocialLinks';

describe('SocialLinks', () => {
  it('normalizes instagram handle', () => {
    expect(normalizeSocialLink('instagram', '@ravi.shoots')).toBe(
      'https://www.instagram.com/ravi.shoots/',
    );
  });

  it('normalizes instagram URL', () => {
    expect(normalizeSocialLink('instagram', 'https://instagram.com/ravi.shoots')).toBe(
      'https://www.instagram.com/ravi.shoots/',
    );
  });

  it('normalizes youtube handle and channel path', () => {
    expect(normalizeSocialLink('youtube', '@SkyframeHyderabad')).toBe(
      'https://www.youtube.com/@SkyframeHyderabad',
    );
    expect(normalizeSocialLink('youtube', 'https://www.youtube.com/@SkyframeHyderabad')).toBe(
      'https://www.youtube.com/@SkyframeHyderabad',
    );
  });

  it('rejects arbitrary hosts', () => {
    expect(() => normalizeSocialLink('instagram', 'https://evil.example/phish')).toThrow(
      'invalid_social_url',
    );
    expect(() => normalizeSocialLink('youtube', 'https://evil.example/x')).toThrow(
      'invalid_social_url',
    );
  });

  it('clears empty input', () => {
    expect(normalizeSocialLink('instagram', '  ')).toBeUndefined();
  });

  it('parses instagram username for app deep link', () => {
    expect(parseInstagramUsername('https://www.instagram.com/ravi.shoots/')).toBe('ravi.shoots');
  });
});
