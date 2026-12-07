import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PosterImage } from '../ui/PosterImage';
import type { MovieSummary } from '../../types/movie';

interface PosterRouletteProps {
  candidates: MovieSummary[];
  selectedMovie: MovieSummary;
  onComplete: () => void;
}

const CARD_WIDTH = 140;
const CARD_GAP = 16;
const STEP = CARD_WIDTH + CARD_GAP;
const TARGET_INDEX = 16;
const TOTAL_SLOTS = 20;

export function PosterRoulette({
  candidates,
  selectedMovie,
  onComplete,
}: PosterRouletteProps) {
  const prefersReducedMotion = useReducedMotion();

  const strip = useMemo(() => {
    const pool = candidates.filter((m) => m.id !== selectedMovie.id);
    const source = pool.length ? pool : [selectedMovie];
    const items: MovieSummary[] = [];

    for (let i = 0; i < TOTAL_SLOTS; i++) {
      if (i === TARGET_INDEX) {
        items.push(selectedMovie);
      } else {
        items.push(source[i % source.length]);
      }
    }
    return items;
  }, [candidates, selectedMovie]);

  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = window.setTimeout(onComplete, 500);
      return () => window.clearTimeout(timer);
    }
  }, [prefersReducedMotion, onComplete]);

  if (prefersReducedMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center justify-center py-16 text-center"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-cinema-gold">
          Selecting your film
        </p>
      </motion.div>
    );
  }

  const startX = -(1 * STEP + CARD_WIDTH / 2);
  const targetX = -(TARGET_INDEX * STEP + CARD_WIDTH / 2);

  return (
    <div className="w-full flex flex-col items-center py-12 overflow-hidden">
      <p className="text-xs uppercase tracking-[0.25em] text-cinema-muted mb-8">
        Curating tonight&apos;s film
      </p>

      <div className="relative w-full h-[230px] overflow-hidden">
        {/* Subtle edge vignettes */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-40 bg-gradient-to-r from-cinema-bg to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-40 bg-gradient-to-l from-cinema-bg to-transparent z-10" />

        {/* Center alignment marker */}
        <div className="pointer-events-none absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[148px] rounded-xl border border-cinema-gold/40 z-10" />

        <motion.div
          className="absolute top-1/2 -translate-y-1/2 left-1/2 flex items-center"
          style={{ gap: `${CARD_GAP}px` }}
          initial={{ x: startX }}
          animate={{ x: targetX }}
          transition={{
            duration: 3.2,
            ease: [0.12, 0.85, 0.22, 1],
          }}
          onAnimationComplete={onComplete}
        >
          {strip.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              style={{ width: `${CARD_WIDTH}px` }}
              className="shrink-0"
            >
              <PosterImage
                src={item.posterUrl}
                alt={item.title}
                className="w-[140px] h-[210px] rounded-lg shadow-lg"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
