import { Request, Response, NextFunction } from 'express';
import { AppError } from '@domain/exceptions/AppError';

const isAppError = (error: unknown): error is AppError => {
    return error instanceof AppError;
};

const toAppError = (error: unknown): AppError => {
    if (isAppError(error)) {
        return error;
    }

    if (error instanceof Error) {
        return new AppError(error.message || 'Something went very wrong!', 500);
    }

    return new AppError('Something went very wrong!', 500);
};

const sendErrorDev = (appError: AppError, res: Response) => {
    res.status(appError.statusCode).json({
        status: appError.status,
        message: appError.message,
        stack: appError.stack,
    });
};

const sendErrorProd = (appError: AppError, res: Response) => {
    res.status(appError.statusCode).json({
        status: appError.status,
        message: appError.message,
    });
};

export const globalErrorHandler = (
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const appError = toAppError(err);

    if (!appError.isOperational) {
        console.error('Unhandled error:', err);
    }

    if (process.env.NODE_ENV === 'development') {
        sendErrorDev(appError, res);
    } else {
        sendErrorProd(appError, res);
    }
};
