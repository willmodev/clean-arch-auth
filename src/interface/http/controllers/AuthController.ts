import { Request, Response, NextFunction } from 'express';
import { LoginUserUseCase } from '../../../application/use-cases/auth/LoginUserUseCase';
import { RefreshTokenUseCase } from '../../../application/use-cases/auth/RefreshTokenUseCase';
import { RequestPasswordResetUseCase } from '../../../application/use-cases/auth/RequestPasswordResetUseCase';
import { ResetPasswordUseCase } from '../../../application/use-cases/auth/ResetPasswordUseCase';

// Note: In a real app avoiding "any" for UseCases is better, defining a container or factory type
export class AuthController {
    constructor(
        private loginUseCase: LoginUserUseCase,
        private refreshTokenUseCase: RefreshTokenUseCase,
        private requestWithResetUseCase: RequestPasswordResetUseCase,
        private resetPasswordUseCase: ResetPasswordUseCase
    ) { }

    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { email, password } = req.body;
            // Ideally validation happens before UseCase (e.g., Joi/Zod middleware)

            const result = await this.loginUseCase.execute(email, password);

            res.status(200).json({
                status: 'success',
                data: result
            });
        } catch (error) {
            next(error);
        }
    };

    refresh = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { refreshToken } = req.body;
            const result = await this.refreshTokenUseCase.execute(refreshToken);

            res.status(200).json({
                status: 'success',
                data: result
            });
        } catch (error) {
            next(error);
        }
    };

    forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { email } = req.body;
            await this.requestWithResetUseCase.execute(email);

            res.status(200).json({
                status: 'success',
                message: 'Token sent to email'
            });
        } catch (error) {
            next(error);
        }
    };

    resetPassword = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { token, newPassword } = req.body;
            await this.resetPasswordUseCase.execute(token, newPassword);

            res.status(200).json({
                status: 'success',
                message: 'Password reset successfully'
            });
        } catch (error) {
            next(error);
        }
    }
}
