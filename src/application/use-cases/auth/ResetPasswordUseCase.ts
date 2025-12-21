import { IUserRepository } from '../../../domain/interfaces/IUserRepository';
import { IAuthService } from '../../../domain/interfaces/IAuthService';
import { AppError } from '../../../domain/exceptions/AppError';

export class ResetPasswordUseCase {
    constructor(
        private userRepository: IUserRepository,
        private authService: IAuthService
    ) { }

    async execute(token: string, newPassword: string) {
        // 1. Find user by token (hashed) and check expiry
        // const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
        // const user = await this.userRepository.findByResetToken(hashedToken);

        // if (!user) throw new AppError('Token invalid or expired', 400);

        // 2. Hash new password
        // user.password = await this.authService.hashPassword(newPassword);
        // user.passwordResetToken = undefined;
        // await this.userRepository.save(user);
    }
}
