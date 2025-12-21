import { IUserRepository } from '../../../domain/interfaces/IUserRepository';
import { IAuthService } from '../../../domain/interfaces/IAuthService';
import { AppError } from '../../../domain/exceptions/AppError';

export class RefreshTokenUseCase {
    constructor(
        private userRepository: IUserRepository,
        private authService: IAuthService
    ) { }

    async execute(refreshToken: string) {
        // 1. Verify refresh token
        const decoded = this.authService.verifyRefreshToken(refreshToken);
        if (!decoded) {
            throw new AppError('Invalid refresh token', 401);
        }

        // 2. Check if user still exists
        const user = await this.userRepository.findById(decoded.userId);
        if (!user) {
            throw new AppError('User no longer exists', 401);
        }

        // 3. Generate new access token
        const accessToken = this.authService.generateAccessToken({ userId: user.id });

        // Optionally rotate refresh token here

        return { accessToken };
    }
}
