import { useState } from 'react';
import { Film } from 'lucide-react';

interface PosterImageProps {
  src: string | null;
  alt: string;
  className?: string;
}

export function PosterImage({ src, alt, className = '' }: PosterImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-cinema-surface border border-cinema-border text-cinema-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <Film className="w-8 h-8 opacity-40" strokeWidth={1.5} />
        <span className="mt-2 text-xs tracking-wide uppercase opacity-60">
          No Poster
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`object-cover bg-cinema-surface ${className}`}
      loading="lazy"
    />
  );
}
