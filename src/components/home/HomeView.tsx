import { Film } from 'lucide-react';

interface HomeViewProps {
  loading?: boolean;
  onPickMovie: () => void;
}

function formatToday(): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());
}

export function HomeView({ loading = false, onPickMovie }: HomeViewProps) {
  return (
    <section className="w-full max-w-2xl mx-auto flex flex-col items-center text-center py-12 sm:py-20">
      <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-cinema-muted">
        {formatToday()}
      </p>

      <h1 className="mt-5 font-display text-4xl sm:text-6xl font-normal tracking-tight text-cinema-text leading-[1.12]">
        One day. One movie.
      </h1>

      <p className="mt-5 text-base sm:text-lg text-cinema-muted font-light max-w-md">
        Let us find something worth watching.
      </p>

      <button
        type="button"
        onClick={onPickMovie}
        disabled={loading}
        aria-busy={loading}
        className="mt-10 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-cinema-gold text-[#0e0e10] font-medium text-sm sm:text-base tracking-wide hover:bg-cinema-gold-hover transition-all duration-200 shadow-[0_0_32px_rgba(212,175,55,0.18)] hover:shadow-[0_0_40px_rgba(212,175,55,0.28)] active:scale-[0.98] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Film className="w-4 h-4" strokeWidth={2} />
        <span>{loading ? 'Selecting...' : 'Pick my movie'}</span>
      </button>
    </section>
  );
}
