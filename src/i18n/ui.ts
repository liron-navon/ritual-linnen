/**
 * Tiny dependency-free i18n loader.
 *
 *   const t = useTranslations('nl');
 *   t('hero.title')                    // → "Professionele …"
 *   t('footer.copyright', { year: 2026, brand: 'Liora' })
 */
import en from './en.json';
import nl from './nl.json';

import type { Locale } from '../config/site';
import { SITE } from '../config/site';

type Dict = Record<string, unknown>;

const DICTIONARIES: Record<Locale, Dict> = { en, nl };

function lookup(dict: Dict, key: string): unknown {
  const parts = key.split('.');
  let cur: unknown = dict;
  for (const p of parts) {
    if (cur && typeof cur === 'object' && p in (cur as Dict)) {
      cur = (cur as Dict)[p];
    } else {
      return undefined;
    }
  }
  return cur;
}

function format(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

export function useTranslations(locale: Locale | string | undefined) {
  const safe: Locale = (SITE.locales as readonly string[]).includes(locale as string)
    ? (locale as Locale)
    : SITE.defaultLocale;
  const dict = DICTIONARIES[safe];
  const fallback = DICTIONARIES[SITE.defaultLocale];

  function resolve(key: string): unknown {
    const raw = lookup(dict, key);
    return raw === undefined ? lookup(fallback, key) : raw;
  }

  function t(key: string, vars?: Record<string, string | number>): string {
    const value = resolve(key);
    if (typeof value !== 'string') return key;
    return format(value, vars);
  }

  /** Read a structured (array / object) translation value. Returns the raw JSON. */
  function tList<T = unknown>(key: string): T {
    const value = resolve(key);
    return (Array.isArray(value) || (value && typeof value === 'object') ? value : []) as T;
  }

  return Object.assign(t, { list: tList });
}

/** Strip locale prefix from pathname so we can re-prefix with a different locale. */
export function stripLocale(path: string): string {
  for (const loc of SITE.locales) {
    if (loc === SITE.defaultLocale) continue;
    if (path === `/${loc}` || path.startsWith(`/${loc}/`)) {
      return path.slice(loc.length + 1) || '/';
    }
  }
  return path || '/';
}

/** Build a locale-prefixed URL. Default locale renders at root. */
export function localizeUrl(locale: Locale | string, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === SITE.defaultLocale) return clean;
  return `/${locale}${clean === '/' ? '' : clean}`;
}
