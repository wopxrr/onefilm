import type {
  MovieDetails,
  MovieFilterParams,
  MovieSummary,
} from '../types/movie';

async function requestJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function discoverMovies(
  filters: MovieFilterParams = {},
  page = 1,
  signal?: AbortSignal,
): Promise<{ movies: MovieSummary[]; totalPages: number }> {
  const params = new URLSearchParams();
  params.set('page', String(page));

  if (filters.genres?.length) params.set('genres', filters.genres.join(','));
  if (filters.excludedGenres?.length) {
    params.set('excludedGenres', filters.excludedGenres.join(','));
  }
  if (filters.yearFrom) params.set('yearFrom', String(filters.yearFrom));
  if (filters.yearTo) params.set('yearTo', String(filters.yearTo));
  if (filters.maxRuntime) params.set('maxRuntime', String(filters.maxRuntime));
  if (filters.minRating) params.set('minRating', String(filters.minRating));
  if (filters.language) params.set('language', filters.language);

  return requestJson(`/api/movies/discover?${params.toString()}`, signal);
}

export async function getMovieDetails(
  id: number,
  signal?: AbortSignal,
): Promise<MovieDetails> {
  const data = await requestJson<{ movie: MovieDetails }>(
    `/api/movies/${id}`,
    signal,
  );
  return data.movie;
}
