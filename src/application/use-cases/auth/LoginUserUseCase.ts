import { IUserRepository } from '../../../domain/interfaces/IUserRepository';
import { IAuthService } from '../../../domain/interfaces/IAuthService';
import { AppError } from '../../../domain/exceptions/AppError';

export class LoginUserUseCase {
    constructor(
        private userRepository: IUserRepository,
        private authService: IAuthService
    ) { }

    async execute(email: string, password: string) {
        // 1. Check if user exists
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new AppError('Invalid email or password', 401);
        }

        // 2. Check password
        const isPasswordValid = await this.authService.comparePassword(password, user.password); // Assuming user has password field
        if (!isPasswordValid) {
            throw new AppError('Invalid email or password', 401);
        }

        // 3. Generate tokens
        const accessToken = this.authService.generateAccessToken({ userId: user.id });
        const refreshToken = this.authService.generateRefreshToken({ userId: user.id });

        return { accessToken, refreshToken, user };
    }
}
