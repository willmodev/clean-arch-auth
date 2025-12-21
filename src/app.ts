import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { globalErrorHandler } from './interface/http/middlewares/errorMiddleware';
import { AppError } from './domain/exceptions/AppError';

const app: Application = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
import authRoutes from './interface/http/routes/auth.routes';

app.use('/api/v1/auth', authRoutes);

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'success', message: 'Server is healthy' });
});

// Test Error Route (Remove in production)
app.get('/error-test', (req: Request, res: Response, next: NextFunction) => {
    next(new AppError('Test operational error', 400));
});

// Handle unhandled routes
app.all('*', (req: Request, res: Response, next: NextFunction) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global Error Handler
app.use(globalErrorHandler);

export default app;
