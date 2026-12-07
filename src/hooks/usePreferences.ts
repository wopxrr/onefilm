import { useCallback, useEffect, useState } from 'react';
import { isUserPreferences, readStorage, writeStorage } from '../services/storage';
import {
  DEFAULT_PREFERENCES,
  type UserPreferences,
} from '../types/preferences';

const PREFERENCES_KEY = 'onefilm:preferences';

export function usePreferences() {
  const [preferences, setPreferences] = useState<UserPreferences>(() =>
    readStorage(PREFERENCES_KEY, DEFAULT_PREFERENCES, isUserPreferences),
  );

  useEffect(() => {
    writeStorage(PREFERENCES_KEY, preferences);
  }, [preferences]);

  const resetPreferences = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES);
  }, []);

  return {
    preferences,
    setPreferences,
    resetPreferences,
  };
}
