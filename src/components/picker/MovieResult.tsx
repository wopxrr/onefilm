import { motion, useReducedMotion } from 'framer-motion';
import { Check, RefreshCw } from 'lucide-react';
import { PosterImage } from '../ui/PosterImage';
import type { MovieDetails } from '../../types/movie';

interface MovieResultProps {
  movie: MovieDetails;
  watchedConfirmed: boolean;
  loadingAnother: boolean;
  error?: string | null;
  onWatchThis: () => void;
  onPickAnother: () => void;
}

export function MovieResult({
  movie,
  watchedConfirmed,
  loadingAnother,
  error,
  onWatchThis,
  onPickAnother,
}: MovieResultProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.2 : 0.45 }}
      className="max-w-3xl mx-auto w-full py-8 sm:py-12 grid grid-cols-1 sm:grid-cols-[230px_1fr] gap-8 items-start"
    >
      <PosterImage
        src={movie.posterUrl}
        alt={movie.title}
        className="w-48 sm:w-full aspect-[2/3] rounded-xl mx-auto shadow-[0_20px_50px_rgba(0,0,0,0.75)] border border-cinema-border"
      />

      <div className="space-y-4 text-center sm:text-left">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-normal leading-tight">
            {movie.title}
          </h2>
          {movie.originalTitle !== movie.title && (
            <p className="text-sm text-cinema-muted mt-1">{movie.originalTitle}</p>
          )}
        </div>

        <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1 text-xs uppercase tracking-widest text-cinema-gold">
          {movie.releaseYear && <span>{movie.releaseYear}</span>}
          {movie.runtime && <span>{movie.runtime} min</span>}
          <span>★ {movie.rating.toFixed(1)}</span>
        </div>

        {movie.genres.length > 0 && (
          <p className="text-xs text-cinema-muted">{movie.genres.join(' · ')}</p>
        )}

        <p className="text-sm sm:text-base text-cinema-text/85 leading-relaxed font-light">
          {movie.overview}
        </p>

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-2.5 text-sm text-red-300"
          >
            {error}
          </p>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: prefersReducedMotion ? 0 : 0.25, duration: 0.35 }}
          className="pt-3 flex flex-wrap justify-center sm:justify-start gap-3"
        >
          <button
            type="button"
            onClick={onWatchThis}
            disabled={watchedConfirmed || loadingAnother}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cinema-gold text-[#0e0e10] font-medium text-sm hover:bg-cinema-gold-hover transition-colors cursor-pointer disabled:opacity-70"
          >
            <Check className="w-4 h-4" strokeWidth={2} />
            <span>{watchedConfirmed ? 'Added to tonight' : "I'll watch this"}</span>
          </button>

          <button
            type="button"
            onClick={onPickAnother}
            disabled={loadingAnother}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-cinema-border text-sm text-cinema-text hover:border-cinema-gold/60 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`w-4 h-4 ${loadingAnother ? 'animate-spin' : ''}`}
              strokeWidth={1.75}
            />
            <span>Pick another</span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
