import { Router } from 'express';
import { container } from '@infrastructure/di/Container';
import { validateBody } from '@presentation/http/middlewares/validateBody';
import {
	loginSchema,
	refreshSchema,
	forgotPasswordSchema,
	resetPasswordSchema,
} from '@presentation/http/validators/authSchemas';

const router = Router();
const { authController } = container;

// Routes
router.post('/login', validateBody(loginSchema), authController.login);
router.post('/refresh-token', validateBody(refreshSchema), authController.refresh);
router.post('/forgot-password', validateBody(forgotPasswordSchema), authController.forgotPassword);
router.post('/reset-password', validateBody(resetPasswordSchema), authController.resetPassword);

export default router;
