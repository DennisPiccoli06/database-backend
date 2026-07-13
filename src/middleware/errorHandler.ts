import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError.js';

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    error: 'Not Found',
    message: `La rotta ${req.method} ${req.originalUrl} non esiste.`,
  });
}

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.name,
      message: err.message,
    });
    return;
  }

  if (err.code === 'P2025') {
    res.status(404).json({ error: 'NotFound', message: 'Risorsa non trovata.' });
    return;
  }
  if (err.code === 'P2002') {
    res.status(409).json({ error: 'Conflict', message: 'Valore gia esistente (vincolo unique).' });
    return;
  }

  console.error('💥 Errore non gestito:', err);
  res.status(500).json({
    error: 'InternalServerError',
    message: 'Si e verificato un errore imprevisto.',
  });
}
