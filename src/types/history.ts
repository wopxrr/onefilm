import type { MovieDetails } from './movie';

export interface WatchHistoryEntry {
  movie: MovieDetails;
  watchedAt: string;
  personalRating: number | null;
  review: string;
}
