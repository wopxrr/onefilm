import type { MovieDetails, MovieFilterParams, MovieSummary } from '../../src/types/movie';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

interface TmdbDiscoverItem {
  id: number;
  title: string;
  original_title: string;
  release_date?: string;
  poster_path: string | null;
  vote_average: number;
  overview: string;
  genre_ids?: number[];
}

interface TmdbMovieResponse {
  id: number;
  title: string;
  original_title: string;
  release_date?: string;
  poster_path: string | null;
  genres?: Array<{ id: number; name: string }>;
  runtime: number | null;
  vote_average: number;
  overview: string;
}

export class TmdbConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TmdbConfigError';
  }
}

export class TmdbTimeoutError extends Error {
  constructor(message = 'TMDB request timed out.') {
    super(message);
    this.name = 'TmdbTimeoutError';
  }
}

export class TmdbUpstreamError extends Error {
  constructor(message = 'TMDB upstream error.') {
    super(message);
    this.name = 'TmdbUpstreamError';
  }
}

function getApiKey(): string {
  const key = process.env.TMDB_API_KEY?.trim();
  if (!key || key === 'your_tmdb_api_key_here') {
    throw new TmdbConfigError('TMDB_API_KEY is not configured on the server.');
  }
  return key;
}

async function tmdbFetch<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const apiKey = getApiKey();
  const url = new URL(`${TMDB_BASE_URL}${path}`);
  const headers: Record<string, string> = { Accept: 'application/json' };

  if (apiKey.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${apiKey}`;
  } else {
    url.searchParams.set('api_key', apiKey);
  }

  for (const [k, v] of Object.entries(params)) {
    if (v) url.searchParams.set(k, v);
  }

  let res: Response;
  try {
    res = await fetch(url.toString(), {
      headers,
      signal: AbortSignal.timeout(8000),
    });
  } catch (err) {
    if (
      err instanceof Error &&
      (err.name === 'TimeoutError' || err.name === 'AbortError')
    ) {
      throw new TmdbTimeoutError();
    }
    throw new TmdbUpstreamError();
  }

  if (!res.ok) {
    throw new TmdbUpstreamError(`TMDB API error (${res.status})`);
  }
  return (await res.json()) as T;
}

function parseReleaseYear(dateStr?: string): number | null {
  if (!dateStr) return null;
  const year = Number(dateStr.slice(0, 4));
  return Number.isFinite(year) && year > 1800 ? year : null;
}

function toPosterUrl(posterPath: string | null): string | null {
  return posterPath ? `${TMDB_IMAGE_BASE}${posterPath}` : null;
}

export async function discoverMovies(
  filters: MovieFilterParams = {},
  page = 1,
): Promise<{ movies: MovieSummary[]; totalPages: number }> {
  const params: Record<string, string> = {
    include_adult: 'false',
    include_video: 'false',
    language: 'en-US',
    sort_by: 'popularity.desc',
    'vote_count.gte': '50',
    page: String(page),
  };

  if (filters.genres?.length) {
    params.with_genres = filters.genres.join(',');
  }
  if (filters.excludedGenres?.length) {
    params.without_genres = filters.excludedGenres.join(',');
  }
  if (filters.yearFrom) {
    params['primary_release_date.gte'] = `${filters.yearFrom}-01-01`;
  }
  if (filters.yearTo) {
    params['primary_release_date.lte'] = `${filters.yearTo}-12-31`;
  }
  if (filters.maxRuntime) {
    params['with_runtime.lte'] = String(filters.maxRuntime);
  }
  if (filters.minRating) {
    params['vote_average.gte'] = String(filters.minRating);
  }
  if (filters.language) {
    params.with_original_language = filters.language;
  }

  const data = await tmdbFetch<{ results: TmdbDiscoverItem[]; total_pages: number }>(
    '/discover/movie',
    params,
  );

  const movies: MovieSummary[] = (data.results ?? []).map((item) => ({
    id: item.id,
    title: item.title,
    originalTitle: item.original_title,
    releaseYear: parseReleaseYear(item.release_date),
    posterUrl: toPosterUrl(item.poster_path),
    rating: Math.round((item.vote_average ?? 0) * 10) / 10,
    overview: item.overview || '',
    genreIds: item.genre_ids ?? [],
  }));

  return {
    movies,
    totalPages: Math.min(data.total_pages || 1, 500),
  };
}

export async function getMovieDetails(id: number): Promise<MovieDetails> {
  const data = await tmdbFetch<TmdbMovieResponse>(`/movie/${id}`, {
    language: 'en-US',
  });

  return {
    id: data.id,
    title: data.title,
    originalTitle: data.original_title,
    releaseYear: parseReleaseYear(data.release_date),
    posterUrl: toPosterUrl(data.poster_path),
    genres: (data.genres ?? []).map((g) => g.name),
    runtime: data.runtime ?? null,
    rating: Math.round((data.vote_average ?? 0) * 10) / 10,
    overview: data.overview || 'No synopsis available.',
  };
}
