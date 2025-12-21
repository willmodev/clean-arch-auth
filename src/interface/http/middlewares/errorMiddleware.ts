import { Request, Response, NextFunction } from 'express';
import { AppError } from '../../../domain/exceptions/AppError';

// Type guard to check if error is AppError
const isAppError = (error: Error): error is AppError => {
    return (error as AppError).isOperational !== undefined;
};

const sendErrorDev = (err: AppError | Error, res: Response) => {
    const statusCode = isAppError(err) ? err.statusCode : 500;
    const status = isAppError(err) ? err.status : 'error';

    res.status(statusCode).json({
        status: status,
        error: err,
        message: err.message,
        stack: err.stack
    });
};

const sendErrorProd = (err: AppError | Error, res: Response) => {
    // Operational, trusted error: send message to client
    if (isAppError(err) && err.isOperational) {
        res.status(err.statusCode).json({
            status: err.status,
            message: err.message
        });
    }
    // Programming or other unknown error: don't leak error details
    else {
        // 1) Log error
        console.error('ERROR 💥', err);

        // 2) Send generic message
        res.status(500).json({
            status: 'error',
            message: 'Something went very wrong!'
        });
    }
};

export const globalErrorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (isAppError(err)) {
        (err as any).statusCode = err.statusCode || 500;
        (err as any).status = err.status || 'error';
    }

    if (process.env.NODE_ENV === 'development') {
        sendErrorDev(err, res);
    } else {
        // Basic copy to not mutate original error potentially
        // In a real scenario we might need deeper cloning or specific handling for Sequelize errors to map them to AppError
        sendErrorProd(err, res);
    }
};
