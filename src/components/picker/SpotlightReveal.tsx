import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PosterImage } from '../ui/PosterImage';
import type { MovieDetails } from '../../types/movie';

interface SpotlightRevealProps {
  movie: MovieDetails;
  onComplete: () => void;
}

export function SpotlightReveal({ movie, onComplete }: SpotlightRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const duration = prefersReducedMotion ? 500 : 1500;
    const timer = window.setTimeout(onComplete, duration);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, onComplete]);

  return (
    <div className="relative w-full flex flex-col items-center justify-center py-12 text-center">
      {/* Subtle spotlight glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: prefersReducedMotion ? 0.3 : 1.0, ease: 'easeOut' }}
        className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-cinema-gold/10 blur-3xl"
      />

      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0.7, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: prefersReducedMotion ? 0.3 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <PosterImage
          src={movie.posterUrl}
          alt={movie.title}
          className="w-48 sm:w-56 aspect-[2/3] rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-cinema-gold/25"
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: prefersReducedMotion ? 0.1 : 0.45,
          duration: prefersReducedMotion ? 0.25 : 0.6,
        }}
        className="relative z-10 mt-6 font-display text-2xl sm:text-4xl font-normal text-cinema-text max-w-lg"
      >
        {movie.title}
      </motion.h2>
    </div>
  );
}
