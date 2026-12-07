export interface MovieSummary {
  id: number;
  title: string;
  originalTitle: string;
  releaseYear: number | null;
  posterUrl: string | null;
  rating: number;
  overview: string;
  genreIds: number[];
}

export interface MovieDetails {
  id: number;
  title: string;
  originalTitle: string;
  releaseYear: number | null;
  posterUrl: string | null;
  genres: string[];
  runtime: number | null;
  rating: number;
  overview: string;
}

export interface MovieFilterParams {
  genres?: number[];
  excludedGenres?: number[];
  yearFrom?: number;
  yearTo?: number;
  maxRuntime?: number;
  minRating?: number;
  language?: string;
}
