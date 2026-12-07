import type { WatchHistoryEntry } from '../types/history';
import type { UserPreferences } from '../types/preferences';

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function isOptionalFiniteNumber(v: unknown): boolean {
  return v === undefined || (typeof v === 'number' && Number.isFinite(v));
}

export function isNumberArray(v: unknown): v is number[] {
  return Array.isArray(v) && v.every((n) => typeof n === 'number' && Number.isFinite(n));
}

export function isUserPreferences(v: unknown): v is UserPreferences {
  if (!isPlainObject(v)) return false;
  return (
    isNumberArray(v.genres) &&
    isNumberArray(v.excludedGenres) &&
    isOptionalFiniteNumber(v.yearFrom) &&
    isOptionalFiniteNumber(v.yearTo) &&
    isOptionalFiniteNumber(v.maxRuntime) &&
    isOptionalFiniteNumber(v.minRating) &&
    (v.language === undefined || typeof v.language === 'string')
  );
}

export function isWatchHistoryList(v: unknown): v is WatchHistoryEntry[] {
  if (!Array.isArray(v)) return false;
  return v.every((entry) => {
    if (!isPlainObject(entry)) return false;
    if (typeof entry.watchedAt !== 'string') return false;
    if (
      entry.personalRating !== null &&
      !(typeof entry.personalRating === 'number' && Number.isFinite(entry.personalRating))
    ) {
      return false;
    }
    if (typeof entry.review !== 'string') return false;
    if (!isPlainObject(entry.movie)) return false;

    const m = entry.movie;
    return (
      typeof m.id === 'number' &&
      Number.isFinite(m.id) &&
      typeof m.title === 'string' &&
      typeof m.rating === 'number' &&
      typeof m.overview === 'string' &&
      Array.isArray(m.genres)
    );
  });
}

export function readStorage<T>(
  key: string,
  fallback: T,
  validate?: (value: unknown) => value is T,
): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (validate && !validate(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or availability errors
  }
}
