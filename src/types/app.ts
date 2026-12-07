import type { MovieDetails, MovieSummary } from './movie';

export type AppView = 'home' | 'picker' | 'history' | 'settings';

export type PickerState =
  | { status: 'idle' }
  | {
      status: 'selecting';
      candidates: MovieSummary[];
      selectedSummary: MovieSummary;
      selectedMovie: MovieDetails;
    }
  | { status: 'revealing'; selectedMovie: MovieDetails }
  | { status: 'result'; selectedMovie: MovieDetails };
