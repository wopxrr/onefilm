export interface UserPreferences {
  genres: number[];
  excludedGenres: number[];
  yearFrom?: number;
  yearTo?: number;
  maxRuntime?: number;
  minRating?: number;
  language?: string;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  genres: [],
  excludedGenres: [],
};
