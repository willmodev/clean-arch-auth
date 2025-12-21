import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { SequelizeUserRepository } from '../../../infrastructure/repositories/SequelizeUserRepository';
import { JwtAuthService } from '../../../infrastructure/services/JwtService';
import { NodemailerService } from '../../../infrastructure/services/NodemailerService';
import { LoginUserUseCase } from '../../../application/use-cases/auth/LoginUserUseCase';
import { RefreshTokenUseCase } from '../../../application/use-cases/auth/RefreshTokenUseCase';
import { RequestPasswordResetUseCase } from '../../../application/use-cases/auth/RequestPasswordResetUseCase';
import { ResetPasswordUseCase } from '../../../application/use-cases/auth/ResetPasswordUseCase';

const router = Router();

// Dependency Injection Composition Root (Simple Manual DI)
// In larger apps, use a DI container like InversifyJS or Tsyringe
const userRepository = new SequelizeUserRepository();
const authService = new JwtAuthService();
const mailService = new NodemailerService();

const loginUseCase = new LoginUserUseCase(userRepository, authService);
const refreshTokenUseCase = new RefreshTokenUseCase(userRepository, authService);
const requestPassResetUseCase = new RequestPasswordResetUseCase(userRepository, mailService);
const resetPassUseCase = new ResetPasswordUseCase(userRepository, authService);

const authController = new AuthController(
    loginUseCase,
    refreshTokenUseCase,
    requestPassResetUseCase,
    resetPassUseCase
);

// Routes
router.post('/login', authController.login);
router.post('/refresh-token', authController.refresh);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

export default router;
