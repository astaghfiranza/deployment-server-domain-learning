import type { Locale } from '../types/domain';
import { en, type Dictionary } from './en';
import { id } from './id';

export function getDictionary(locale: Locale): Dictionary {
  return locale === 'id' ? id : en;
}

export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'id') {
    if (normalized === '/') return '/id';
    if (normalized.startsWith('/#')) return `/id${normalized.slice(1)}`;
    return `/id${normalized}`;
  }
  return normalized;
}

/**
 * Given the current URL pathname, computes the equivalent path in the target locale.
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const isCurrentlyId = cleanPath === '/id' || cleanPath.startsWith('/id/');
  const basePath = isCurrentlyId
    ? cleanPath === '/id'
      ? '/'
      : cleanPath.slice(3)
    : cleanPath;

  return localePath(targetLocale, basePath || '/');
}
