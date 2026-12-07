import { Router } from 'express';
import {
  getMovieErrorResponse,
  parseMovieFilters,
  parseOptionalNumber,
} from '../services/movieHttp.js';
import { discoverMovies, getMovieDetails } from '../services/tmdb.js';

export const moviesRouter = Router();

moviesRouter.get('/discover', async (req, res) => {
  try {
    const filters = parseMovieFilters(req.query as Record<string, unknown>);
    const page = Math.max(
      1,
      Math.min(500, parseOptionalNumber(req.query.page) ?? 1),
    );
    const result = await discoverMovies(filters, page);
    res.json(result);
  } catch (err) {
    const { status, error } = getMovieErrorResponse(err);
    res.status(status).json({ error });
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
    const { status, error } = getMovieErrorResponse(err);
    res.status(status).json({ error });
  }
});
