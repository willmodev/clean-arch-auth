import { IUserRepository } from '../../../domain/interfaces/IUserRepository';
import { IAuthService } from '../../../domain/interfaces/IAuthService';
import { AppError } from '../../../domain/exceptions/AppError';
import crypto from 'crypto';
import { Password } from '@domain/value-objects/Password';
import { ResetPasswordInputDto, ResetPasswordOutputDto } from '@application/dtos/auth/AuthDtos';

export class ResetPasswordUseCase {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly authService: IAuthService
    ) { }

    async execute(input: ResetPasswordInputDto): Promise<ResetPasswordOutputDto> {
        const hashedToken = crypto.createHash('sha256').update(input.token).digest('hex');
        const user = await this.userRepository.findByResetToken(hashedToken);

        if (!user || user.isPasswordResetTokenExpired()) {
            throw new AppError('Token invalid or expired', 400);
        }

        const newPassword = Password.create(input.newPassword);
        const hashedPassword = await this.authService.hashPassword(newPassword.value);

        user.updatePasswordHash(hashedPassword);
        user.clearPasswordResetToken();
        await this.userRepository.update(user);

        return { message: 'Password reset successfully' };
    }
}
