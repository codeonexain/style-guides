import type { NextFunction, Request, Response } from 'express';

import { HttpError } from '../lib/http-error';
import { logger } from '../config/logger';

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof HttpError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }

  logger.error('Unexpected error', { err });
  res.status(500).json({ message: 'Internal server error' });
}
