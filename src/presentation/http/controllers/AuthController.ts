import { Request, Response, NextFunction } from 'express';
import { LoginUserUseCase } from '@application/use-cases/auth/LoginUserUseCase';
import { RefreshTokenUseCase } from '@application/use-cases/auth/RefreshTokenUseCase';
import { RequestPasswordResetUseCase } from '@application/use-cases/auth/RequestPasswordResetUseCase';
import { ResetPasswordUseCase } from '@application/use-cases/auth/ResetPasswordUseCase';
import {
    LoginUserInputDto,
    RefreshTokenInputDto,
    RequestPasswordResetInputDto,
    ResetPasswordInputDto,
} from '@application/dtos/auth/AuthDtos';

export class AuthController {
    constructor(
        private readonly loginUseCase: LoginUserUseCase,
        private readonly refreshTokenUseCase: RefreshTokenUseCase,
        private readonly requestWithResetUseCase: RequestPasswordResetUseCase,
        private readonly resetPasswordUseCase: ResetPasswordUseCase
    ) { }

    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.loginUseCase.execute(req.body as LoginUserInputDto);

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
            const result = await this.refreshTokenUseCase.execute(req.body as RefreshTokenInputDto);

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
            const result = await this.requestWithResetUseCase.execute(req.body as RequestPasswordResetInputDto);

            res.status(200).json({
                status: 'success',
                data: result
            });
        } catch (error) {
            next(error);
        }
    };

    resetPassword = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.resetPasswordUseCase.execute(req.body as ResetPasswordInputDto);

            res.status(200).json({
                status: 'success',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }
}
