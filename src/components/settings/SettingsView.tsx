import { RotateCcw } from 'lucide-react';
import { LANGUAGE_OPTIONS, TMDB_GENRES } from '../../constants/genres';
import {
  DEFAULT_PREFERENCES,
  type UserPreferences,
} from '../../types/preferences';

interface SettingsViewProps {
  preferences: UserPreferences;
  onChange: (next: UserPreferences) => void;
  onDone: () => void;
}

export function SettingsView({
  preferences,
  onChange,
  onDone,
}: SettingsViewProps) {
  const toggleIncludeGenre = (id: number) => {
    const exists = preferences.genres.includes(id);
    onChange({
      ...preferences,
      genres: exists
        ? preferences.genres.filter((g) => g !== id)
        : [...preferences.genres, id],
      excludedGenres: preferences.excludedGenres.filter((g) => g !== id),
    });
  };

  const toggleExcludeGenre = (id: number) => {
    const exists = preferences.excludedGenres.includes(id);
    onChange({
      ...preferences,
      excludedGenres: exists
        ? preferences.excludedGenres.filter((g) => g !== id)
        : [...preferences.excludedGenres, id],
      genres: preferences.genres.filter((g) => g !== id),
    });
  };

  const parseOptionalInt = (val: string): number | undefined => {
    const n = Number(val);
    return val.trim() && Number.isFinite(n) ? n : undefined;
  };

  return (
    <section className="max-w-2xl mx-auto w-full py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-normal">
            Preferences
          </h2>
          <p className="text-xs text-cinema-muted mt-1">
            All filters are optional.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onChange(DEFAULT_PREFERENCES)}
          className="inline-flex items-center gap-1.5 text-xs text-cinema-muted hover:text-cinema-text transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Included Genres */}
      <div className="space-y-2.5">
        <label className="block text-xs uppercase tracking-widest text-cinema-muted">
          Include Genres
        </label>
        <div className="flex flex-wrap gap-2">
          {TMDB_GENRES.map((genre) => {
            const active = preferences.genres.includes(genre.id);
            return (
              <button
                key={genre.id}
                type="button"
                onClick={() => toggleIncludeGenre(genre.id)}
                className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                  active
                    ? 'border-cinema-gold bg-cinema-gold/15 text-cinema-gold'
                    : 'border-cinema-border text-cinema-muted hover:text-cinema-text'
                }`}
              >
                {genre.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Excluded Genres */}
      <div className="space-y-2.5">
        <label className="block text-xs uppercase tracking-widest text-cinema-muted">
          Exclude Genres
        </label>
        <div className="flex flex-wrap gap-2">
          {TMDB_GENRES.map((genre) => {
            const active = preferences.excludedGenres.includes(genre.id);
            return (
              <button
                key={genre.id}
                type="button"
                onClick={() => toggleExcludeGenre(genre.id)}
                className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                  active
                    ? 'border-red-400/60 bg-red-400/10 text-red-300'
                    : 'border-cinema-border text-cinema-muted hover:text-cinema-text'
                }`}
              >
                {genre.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Numeric & Language Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-widest text-cinema-muted mb-2">
            Release Year Range
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1900}
              max={2030}
              placeholder="From"
              value={preferences.yearFrom ?? ''}
              onChange={(e) =>
                onChange({
                  ...preferences,
                  yearFrom: parseOptionalInt(e.target.value),
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-cinema-surface border border-cinema-border text-sm text-cinema-text focus:outline-none focus:border-cinema-gold"
            />
            <span className="text-cinema-muted text-xs">–</span>
            <input
              type="number"
              min={1900}
              max={2030}
              placeholder="To"
              value={preferences.yearTo ?? ''}
              onChange={(e) =>
                onChange({
                  ...preferences,
                  yearTo: parseOptionalInt(e.target.value),
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-cinema-surface border border-cinema-border text-sm text-cinema-text focus:outline-none focus:border-cinema-gold"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-cinema-muted mb-2">
            Max Duration (minutes)
          </label>
          <input
            type="number"
            min={30}
            max={400}
            placeholder="e.g. 120"
            value={preferences.maxRuntime ?? ''}
            onChange={(e) =>
              onChange({
                ...preferences,
                maxRuntime: parseOptionalInt(e.target.value),
              })
            }
            className="w-full px-3 py-2 rounded-lg bg-cinema-surface border border-cinema-border text-sm text-cinema-text focus:outline-none focus:border-cinema-gold"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-cinema-muted mb-2">
            Minimum Rating (0–9)
          </label>
          <input
            type="number"
            min={0}
            max={9}
            step={0.5}
            placeholder="e.g. 7.0"
            value={preferences.minRating ?? ''}
            onChange={(e) => {
              const val = Number(e.target.value);
              onChange({
                ...preferences,
                minRating:
                  e.target.value.trim() && Number.isFinite(val)
                    ? val
                    : undefined,
              });
            }}
            className="w-full px-3 py-2 rounded-lg bg-cinema-surface border border-cinema-border text-sm text-cinema-text focus:outline-none focus:border-cinema-gold"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-cinema-muted mb-2">
            Original Language
          </label>
          <select
            value={preferences.language ?? ''}
            onChange={(e) =>
              onChange({
                ...preferences,
                language: e.target.value || undefined,
              })
            }
            className="w-full px-3 py-2 rounded-lg bg-cinema-surface border border-cinema-border text-sm text-cinema-text focus:outline-none focus:border-cinema-gold"
          >
            {LANGUAGE_OPTIONS.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onDone}
          className="px-6 py-2.5 rounded-full bg-cinema-gold text-[#0e0e10] font-medium text-sm hover:bg-cinema-gold-hover transition-colors cursor-pointer"
        >
          Done
        </button>
      </div>
    </section>
  );
}
