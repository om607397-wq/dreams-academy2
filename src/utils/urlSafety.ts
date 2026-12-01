import type { BilingualText, Language } from '../types/siteContent';

export function getText(val: BilingualText | undefined, lang: Language): string {
  if (!val) return '';
  const primary = val[lang]?.trim();
  if (primary) return primary;
  return (lang === 'ar' ? val.en : val.ar)?.trim() || '';
}

export function sanitizeExternalUrl(url: string | undefined): string {
  if (!url) return '#';
  const trimmed = url.trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('/images/') || trimmed.startsWith('#')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '#';
  }
  return '#';
}
