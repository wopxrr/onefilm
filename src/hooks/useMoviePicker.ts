import { useCallback, useEffect, useRef, useState } from 'react';
import { discoverMovies, getMovieDetails } from '../services/api';
import { isNumberArray, readStorage, writeStorage } from '../services/storage';
import type { PickerState } from '../types/app';
import type { MovieSummary } from '../types/movie';
import type { UserPreferences } from '../types/preferences';

const REJECTED_STORAGE_KEY = 'onefilm:rejected';
const MAX_PAGE_ATTEMPTS = 4;

export function useMoviePicker(
  preferences: UserPreferences,
  watchedIds: number[],
) {
  const [pickerState, setPickerState] = useState<PickerState>({ status: 'idle' });
  const [rejectedIds, setRejectedIds] = useState<number[]>(() =>
    readStorage(REJECTED_STORAGE_KEY, [], isNumberArray),
  );
  const [watchedConfirmed, setWatchedConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    writeStorage(REJECTED_STORAGE_KEY, rejectedIds.slice(-30));
  }, [rejectedIds]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const startSelection = useCallback(
    async (excludeIds: number[]) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setLoading(true);
      setError(null);
      setWatchedConfirmed(false);

      try {
        const allExcluded = new Set([...watchedIds, ...excludeIds]);
        const triedPages = new Set<number>();

        let nextPage = Math.floor(Math.random() * 5) + 1;
        let maxPage = 5;
        let anyMoviesReturned = false;
        let candidates: MovieSummary[] = [];
        let pool: MovieSummary[] = [];

        while (triedPages.size < MAX_PAGE_ATTEMPTS && !controller.signal.aborted) {
          triedPages.add(nextPage);
          const { movies, totalPages } = await discoverMovies(
            preferences,
            nextPage,
            controller.signal,
          );
          if (controller.signal.aborted) return;

          maxPage = Math.max(1, Math.min(totalPages || 1, 20));
          if (movies.length > 0) {
            anyMoviesReturned = true;
          }

          const unwatched = movies.filter((m) => !watchedIds.includes(m.id));
          const preferredPool = unwatched.filter((m) => !allExcluded.has(m.id));

          if (preferredPool.length > 0) {
            candidates = movies;
            pool = preferredPool;
            break;
          }

          if (!pool.length && unwatched.length > 0) {
            candidates = movies;
            pool = unwatched;
          }

          // Pick next untried page within valid bounds (prioritize page 1 first)
          if (!triedPages.has(1)) {
            nextPage = 1;
            continue;
          }

          let candidatePage: number | null = null;
          for (let p = 1; p <= maxPage; p++) {
            if (!triedPages.has(p)) {
              candidatePage = p;
              break;
            }
          }
          if (candidatePage === null) break;
          nextPage = candidatePage;
        }

        if (controller.signal.aborted) return;

        if (!pool.length) {
          setError(
            anyMoviesReturned
              ? 'You have watched all matching movies. Try adjusting your preferences.'
              : 'No movies matched your current preferences.',
          );
          return;
        }

        const pick = pool[Math.floor(Math.random() * pool.length)];
        const details = await getMovieDetails(pick.id, controller.signal);

        if (abortControllerRef.current !== controller) return;

        setPickerState({
          status: 'selecting',
          candidates,
          selectedSummary: pick,
          selectedMovie: details,
        });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setError(err instanceof Error ? err.message : 'Unable to load movie data.');
      } finally {
        if (abortControllerRef.current === controller) {
          setLoading(false);
        }
      }
    },
    [preferences, watchedIds],
  );

  const pickMovie = useCallback(() => {
    void startSelection(rejectedIds);
  }, [rejectedIds, startSelection]);

  const pickAnother = useCallback(() => {
    const currentId =
      pickerState.status === 'result' ? pickerState.selectedMovie.id : null;
    const nextRejected = currentId
      ? [...rejectedIds, currentId].slice(-30)
      : rejectedIds;
    setRejectedIds(nextRejected);
    void startSelection(nextRejected);
  }, [pickerState, rejectedIds, startSelection]);

  const completeRoulette = useCallback(() => {
    setPickerState((prev) =>
      prev.status === 'selecting'
        ? { status: 'revealing', selectedMovie: prev.selectedMovie }
        : prev,
    );
  }, []);

  const completeReveal = useCallback(() => {
    setPickerState((prev) =>
      prev.status === 'revealing'
        ? { status: 'result', selectedMovie: prev.selectedMovie }
        : prev,
    );
  }, []);

  const markWatchedConfirmed = useCallback(() => {
    setWatchedConfirmed(true);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const resetPicker = useCallback(() => {
    abortControllerRef.current?.abort();
    setLoading(false);
    setError(null);
    setWatchedConfirmed(false);
    setPickerState({ status: 'idle' });
  }, []);

  return {
    pickerState,
    loading,
    error,
    watchedConfirmed,
    pickMovie,
    pickAnother,
    completeRoulette,
    completeReveal,
    markWatchedConfirmed,
    clearError,
    resetPicker,
  };
}
