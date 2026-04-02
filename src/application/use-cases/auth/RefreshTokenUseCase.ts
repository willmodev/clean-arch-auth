import { IUserRepository } from '../../../domain/interfaces/IUserRepository';
import { IAuthService } from '../../../domain/interfaces/IAuthService';
import { AppError } from '../../../domain/exceptions/AppError';
import { RefreshTokenInputDto, RefreshTokenOutputDto } from '@application/dtos/auth/AuthDtos';

export class RefreshTokenUseCase {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly authService: IAuthService
    ) { }

    async execute(input: RefreshTokenInputDto): Promise<RefreshTokenOutputDto> {
        const decoded = this.authService.verifyRefreshToken(input.refreshToken);
        if (!decoded) {
            throw new AppError('Invalid refresh token', 401);
        }

        const user = await this.userRepository.findById(decoded.userId);
        if (!user) {
            throw new AppError('User no longer exists', 401);
        }

        const accessToken = this.authService.generateAccessToken({ userId: user.id, role: user.role });

        return { accessToken };
    }
}
