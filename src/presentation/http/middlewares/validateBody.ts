import { NextFunction, Request, RequestHandler, Response } from 'express';
import { AnyZodObject, ZodError } from 'zod';
import { AppError } from '@domain/exceptions/AppError';

export const validateBody = (schema: AnyZodObject): RequestHandler => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            req.body = schema.parse(req.body);
            next();
        } catch (error: unknown) {
            if (error instanceof ZodError) {
                const validationMessage = error.issues.map((issue) => issue.message).join(', ');
                next(new AppError(validationMessage, 400));
                return;
            }

            next(error);
        }
    };
};
