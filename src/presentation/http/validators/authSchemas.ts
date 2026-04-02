import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().email('A valid email is required'),
    password: z.string().min(8, 'Password must contain at least 8 characters'),
}).strict();

export const refreshSchema = z.object({
    refreshToken: z.string().min(1, 'Refresh token is required'),
}).strict();

export const forgotPasswordSchema = z.object({
    email: z.string().email('A valid email is required'),
}).strict();

export const resetPasswordSchema = z.object({
    token: z.string().min(1, 'Reset token is required'),
    newPassword: z.string().min(8, 'Password must contain at least 8 characters'),
}).strict();
