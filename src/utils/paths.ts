export type Locale = 'zh' | 'en' | 'ja';

export const LOCALES: readonly Locale[] = ['zh', 'en', 'ja'] as const;
export const DEFAULT_LOCALE: Locale = 'zh';

export const LOCALE_LABELS: Record<Locale, string> = {
  zh: '繁中',
  en: 'EN',
  ja: '日本語',
};

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  zh: 'zh-Hant',
  en: 'en',
  ja: 'ja',
};

export const LOCALE_OG: Record<Locale, string> = {
  zh: 'zh_HK',
  en: 'en_US',
  ja: 'ja_JP',
};

export function normalizeBase(baseUrl = import.meta.env?.BASE_URL || '/'): string {
  const withLeading = baseUrl.startsWith('/') ? baseUrl : `/${baseUrl}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function withBase(path = '', baseUrl = import.meta.env?.BASE_URL || '/'): string {
  if (/^(?:https?:|mailto:|tel:|#)/.test(path)) return path;

  const normalizedBase = normalizeBase(baseUrl);
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}

export function withLocale(
  locale: Locale,
  path = '',
  baseUrl = import.meta.env?.BASE_URL || '/',
): string {
  if (/^(?:https?:|mailto:|tel:|#)/.test(path)) return path;

  const cleanPath = path.replace(/^\/+/, '');
  const prefix = locale === DEFAULT_LOCALE ? '' : `${locale}/`;
  return withBase(`${prefix}${cleanPath}`, baseUrl);
}

export function stripLocaleFromPath(
  pathname: string,
  baseUrl = import.meta.env?.BASE_URL || '/',
): string {
  const normalizedBase = normalizeBase(baseUrl);
  let relative = pathname;

  if (relative.startsWith(normalizedBase)) {
    relative = relative.slice(normalizedBase.length);
  } else if (normalizedBase !== '/' && relative === normalizedBase.slice(0, -1)) {
    relative = '';
  } else {
    relative = relative.replace(/^\/+/, '');
  }

  relative = relative.replace(/^(?:en|ja)(?:\/|$)/, '');
  relative = relative.replace(/^\/+/, '');

  if (!relative) return '';
  if (!relative.endsWith('/') && !/\.[a-z0-9]+$/i.test(relative)) {
    return `${relative}/`;
  }
  return relative;
}

export function switchLocalePath(
  pathname: string,
  targetLocale: Locale,
  baseUrl = import.meta.env?.BASE_URL || '/',
): string {
  const stripped = stripLocaleFromPath(pathname, baseUrl);
  return withLocale(targetLocale, stripped, baseUrl);
}

