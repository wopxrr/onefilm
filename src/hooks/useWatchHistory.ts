import { useCallback, useEffect, useMemo, useState } from 'react';
import { isWatchHistoryList, readStorage, writeStorage } from '../services/storage';
import type { WatchHistoryEntry } from '../types/history';
import type { MovieDetails } from '../types/movie';

const HISTORY_KEY = 'onefilm:history';

export function useWatchHistory() {
  const [history, setHistory] = useState<WatchHistoryEntry[]>(() =>
    readStorage(HISTORY_KEY, [], isWatchHistoryList),
  );

  useEffect(() => {
    writeStorage(HISTORY_KEY, history);
  }, [history]);

  const watchedIds = useMemo(
    () => history.map((entry) => entry.movie.id),
    [history],
  );

  const addHistoryEntry = useCallback(
    (movie: MovieDetails, personalRating: number | null, review: string) => {
      const entry: WatchHistoryEntry = {
        movie,
        watchedAt: new Date().toISOString(),
        personalRating,
        review,
      };
      setHistory((prev) => [
        entry,
        ...prev.filter((item) => item.movie.id !== movie.id),
      ]);
    },
    [],
  );

  const removeHistoryEntry = useCallback((movieId: number) => {
    setHistory((prev) => prev.filter((item) => item.movie.id !== movieId));
  }, []);

  return {
    history,
    watchedIds,
    addHistoryEntry,
    removeHistoryEntry,
  };
}
