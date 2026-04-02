import { Router } from 'express';
import { container } from '@infrastructure/di/Container';

const router = Router();
const { authController } = container;

// Routes
router.post('/login', authController.login);
router.post('/refresh-token', authController.refresh);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

export default router;
