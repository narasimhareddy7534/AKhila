import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error('Error:', err);

    if (err.name === 'ZodError') {
        return res.status(400).json({
            error: 'Validation error',
            details: err.errors,
        });
    }

    if (err.name === 'PrismaClientKnownRequestError') {
        if (err.code === 'P2002') {
            return res.status(409).json({ error: 'Resource already exists' });
        }
        if (err.code === 'P2025') {
            return res.status(404).json({ error: 'Resource not found' });
        }
    }

    res.status(err.status || 500).json({
        error: err.message || 'Internal server error',
    });
};
