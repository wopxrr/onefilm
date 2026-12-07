import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { PosterImage } from '../ui/PosterImage';
import type { WatchHistoryEntry } from '../../types/history';

interface HistoryViewProps {
  entries: WatchHistoryEntry[];
  onRemove: (movieId: number) => void;
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso));
}

export function HistoryView({ entries, onRemove }: HistoryViewProps) {
  const [selected, setSelected] = useState<WatchHistoryEntry | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  if (!entries.length) {
    return (
      <section className="max-w-xl mx-auto text-center py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-normal">
          Watch History
        </h2>
        <p className="mt-3 text-sm text-cinema-muted">
          Movies you mark as watched will appear here.
        </p>
      </section>
    );
  }

  return (
    <section className="max-w-2xl mx-auto w-full py-8 space-y-6">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-2xl sm:text-3xl font-normal">
          Watch History
        </h2>
        <span className="text-xs text-cinema-muted">
          {entries.length} {entries.length === 1 ? 'film' : 'films'}
        </span>
      </div>

      <ul className="divide-y divide-cinema-border/60">
        {entries.map((entry) => (
          <li key={`${entry.movie.id}-${entry.watchedAt}`}>
            <button
              type="button"
              onClick={() => setSelected(entry)}
              className="w-full py-4 flex items-center gap-4 text-left hover:bg-cinema-surface/40 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
            >
              <PosterImage
                src={entry.movie.posterUrl}
                alt={entry.movie.title}
                className="w-12 h-18 rounded-md shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm sm:text-base text-cinema-text truncate">
                  {entry.movie.title}
                </p>
                <p className="text-xs text-cinema-muted mt-0.5">
                  Watched {formatDate(entry.watchedAt)}
                </p>
              </div>
              {entry.personalRating !== null && (
                <span className="text-xs font-medium text-cinema-gold shrink-0">
                  {entry.personalRating}/10
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm px-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl bg-cinema-surface border border-cinema-border p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4">
                <PosterImage
                  src={selected.movie.posterUrl}
                  alt={selected.movie.title}
                  className="w-20 h-30 rounded-lg shrink-0"
                />
                <div>
                  <h3 className="font-display text-2xl font-normal">
                    {selected.movie.title}
                  </h3>
                  <p className="text-xs text-cinema-gold mt-1">
                    {selected.movie.releaseYear ?? ''}
                    {selected.movie.runtime ? ` · ${selected.movie.runtime} min` : ''}
                    {` · ★ ${selected.movie.rating.toFixed(1)}`}
                  </p>
                  <p className="text-xs text-cinema-muted mt-2">
                    Watched {formatDate(selected.watchedAt)}
                    {selected.personalRating !== null
                      ? ` · Your rating: ${selected.personalRating}/10`
                      : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 text-cinema-muted hover:text-cinema-text cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-cinema-text/85 leading-relaxed font-light">
              {selected.movie.overview}
            </p>

            {selected.review && (
              <blockquote className="border-l-2 border-cinema-gold/50 pl-3 text-sm italic text-cinema-muted">
                &ldquo;{selected.review}&rdquo;
              </blockquote>
            )}

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => {
                  onRemove(selected.movie.id);
                  setSelected(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs text-red-400/80 hover:text-red-300 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove from history</span>
              </button>

              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-1.5 rounded-full border border-cinema-border text-xs text-cinema-text hover:border-cinema-gold/60 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
