import type { Request, Response } from 'express';
import {
  getMovieErrorResponse,
  parseMovieFilters,
  parseOptionalNumber,
} from '../../server/services/movieHttp.js';
import { discoverMovies } from '../../server/services/tmdb.js';

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const query = req.query as Record<string, unknown>;
    const filters = parseMovieFilters(query);
    const page = Math.max(1, Math.min(500, parseOptionalNumber(query.page) ?? 1));
    const result = await discoverMovies(filters, page);
    res.status(200).json(result);
  } catch (err) {
    const { status, error } = getMovieErrorResponse(err);
    res.status(status).json({ error });
  }
}
