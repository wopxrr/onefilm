import type { Request, Response } from 'express';
import { getMovieErrorResponse } from '../../server/services/movieHttp.js';
import { getMovieDetails } from '../../server/services/tmdb.js';

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const rawId = Array.isArray(req.query.id) ? req.query.id[0] : req.query.id;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid movie ID' });
    return;
  }

  try {
    const movie = await getMovieDetails(id);
    res.status(200).json({ movie });
  } catch (err) {
    const { status, error } = getMovieErrorResponse(err);
    res.status(status).json({ error });
  }
}
