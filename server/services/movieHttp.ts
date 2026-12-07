import type { MovieFilterParams } from '../../src/types/movie';
import { TmdbConfigError, TmdbTimeoutError } from './tmdb.js';

export function parseNumberList(raw: unknown): number[] | undefined {
  if (typeof raw !== 'string' || !raw.trim()) return undefined;
  const nums = raw
    .split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isInteger(n) && n > 0);
  return nums.length ? nums : undefined;
}

export function parseOptionalNumber(raw: unknown): number | undefined {
  if (typeof raw !== 'string' || !raw.trim()) return undefined;
  const num = Number(raw);
  return Number.isFinite(num) ? num : undefined;
}

export function parseMovieFilters(
  query: Record<string, unknown>,
): MovieFilterParams {
  return {
    genres: parseNumberList(query.genres),
    excludedGenres: parseNumberList(query.excludedGenres),
    yearFrom: parseOptionalNumber(query.yearFrom),
    yearTo: parseOptionalNumber(query.yearTo),
    maxRuntime: parseOptionalNumber(query.maxRuntime),
    minRating: parseOptionalNumber(query.minRating),
    language:
      typeof query.language === 'string' && query.language.trim()
        ? query.language.trim()
        : undefined,
  };
}

export function getMovieErrorResponse(err: unknown): {
  status: number;
  error: string;
} {
  if (err instanceof TmdbConfigError) {
    return { status: 503, error: err.message };
  }
  if (err instanceof TmdbTimeoutError) {
    return {
      status: 504,
      error: 'Movie database request timed out. Please try again.',
    };
  }
  return {
    status: 502,
    error: 'Unable to reach the movie database. Please try again later.',
  };
}
