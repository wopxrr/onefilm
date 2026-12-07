import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { PosterImage } from '../ui/PosterImage';
import type { MovieDetails } from '../../types/movie';

interface JournalModalProps {
  movie: MovieDetails;
  onSave: (rating: number | null, review: string) => void;
  onClose: () => void;
}

export function JournalModal({ movie, onSave, onClose }: JournalModalProps) {
  const [rating, setRating] = useState<number | null>(null);
  const [review, setReview] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(rating, review.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="journal-title"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-cinema-surface border border-cinema-border p-6 space-y-5 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <PosterImage
              src={movie.posterUrl}
              alt={movie.title}
              className="w-12 h-18 rounded-md shrink-0"
            />
            <div>
              <p className="text-[11px] uppercase tracking-widest text-cinema-gold">
                Movie Journal
              </p>
              <h3 id="journal-title" className="font-display text-xl">
                {movie.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-cinema-muted hover:text-cinema-text cursor-pointer"
            aria-label="Close journal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          <label className="block text-xs uppercase tracking-widest text-cinema-muted">
            Personal Rating (optional)
          </label>
          <div className="grid grid-cols-10 gap-1.5">
            {Array.from({ length: 10 }, (_, idx) => idx + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(rating === n ? null : n)}
                className={`py-1.5 rounded-md text-xs border transition-colors cursor-pointer ${
                  rating === n
                    ? 'border-cinema-gold bg-cinema-gold text-[#0e0e10] font-semibold'
                    : 'border-cinema-border text-cinema-muted hover:text-cinema-text'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="journal-review"
            className="block text-xs uppercase tracking-widest text-cinema-muted"
          >
            Short Review (optional)
          </label>
          <textarea
            id="journal-review"
            rows={3}
            maxLength={300}
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="A quick thought after watching..."
            className="w-full px-3 py-2 rounded-lg bg-cinema-bg border border-cinema-border text-sm text-cinema-text focus:outline-none focus:border-cinema-gold resize-none"
          />
        </div>

        <div className="flex justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full text-xs text-cinema-muted hover:text-cinema-text cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-full bg-cinema-gold text-[#0e0e10] font-medium text-xs hover:bg-cinema-gold-hover transition-colors cursor-pointer"
          >
            Mark as watched
          </button>
        </div>
      </form>
    </div>
  );
}
