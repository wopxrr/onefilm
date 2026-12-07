import { Router } from 'express';
import type { MovieFilterParams } from '../../src/types/movie';
import {
  discoverMovies,
  getMovieDetails,
  TmdbConfigError,
  TmdbTimeoutError,
} from '../services/tmdb';

export const moviesRouter = Router();

function parseNumberList(raw: unknown): number[] | undefined {
  if (typeof raw !== 'string' || !raw.trim()) return undefined;
  const nums = raw
    .split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isInteger(n) && n > 0);
  return nums.length ? nums : undefined;
}

function parseOptionalNumber(raw: unknown): number | undefined {
  if (typeof raw !== 'string' || !raw.trim()) return undefined;
  const num = Number(raw);
  return Number.isFinite(num) ? num : undefined;
}

function sendMovieError(res: Parameters<Parameters<typeof moviesRouter.get>[1]>[1], err: unknown) {
  if (err instanceof TmdbConfigError) {
    res.status(503).json({ error: err.message });
    return;
  }
  if (err instanceof TmdbTimeoutError) {
    res.status(504).json({
      error: 'Movie database request timed out. Please try again.',
    });
    return;
  }
  res.status(502).json({
    error: 'Unable to reach the movie database. Please try again later.',
  });
}

moviesRouter.get('/discover', async (req, res) => {
  try {
    const filters: MovieFilterParams = {
      genres: parseNumberList(req.query.genres),
      excludedGenres: parseNumberList(req.query.excludedGenres),
      yearFrom: parseOptionalNumber(req.query.yearFrom),
      yearTo: parseOptionalNumber(req.query.yearTo),
      maxRuntime: parseOptionalNumber(req.query.maxRuntime),
      minRating: parseOptionalNumber(req.query.minRating),
      language:
        typeof req.query.language === 'string' && req.query.language.trim()
          ? req.query.language.trim()
          : undefined,
    };

    const page = Math.max(1, Math.min(500, parseOptionalNumber(req.query.page) ?? 1));
    const result = await discoverMovies(filters, page);
    res.json(result);
  } catch (err) {
    sendMovieError(res, err);
  }
});

moviesRouter.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid movie ID' });
    return;
  }

  try {
    const movie = await getMovieDetails(id);
    res.json({ movie });
  } catch (err) {
    sendMovieError(res, err);
  }
});
