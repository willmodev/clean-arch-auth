import { IUserRepository } from '../../../domain/interfaces/IUserRepository';
import { IAuthService } from '../../../domain/interfaces/IAuthService';
import { AppError } from '../../../domain/exceptions/AppError';
import { Email } from '@domain/value-objects/Email';
import { LoginUserInputDto, LoginUserOutputDto } from '@application/dtos/auth/AuthDtos';
import { UserOutputMapper } from '@application/mappers/UserOutputMapper';

export class LoginUserUseCase {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly authService: IAuthService
    ) { }

    async execute(input: LoginUserInputDto): Promise<LoginUserOutputDto> {
        const email = Email.create(input.email);
        const user = await this.userRepository.findByEmail(email.value);

        if (!user) {
            throw new AppError('Invalid email or password', 401);
        }

        const isPasswordValid = await this.authService.comparePassword(input.password, user.passwordHash);
        if (!isPasswordValid) {
            throw new AppError('Invalid email or password', 401);
        }

        const accessToken = this.authService.generateAccessToken({ userId: user.id, role: user.role });
        const refreshToken = this.authService.generateRefreshToken({ userId: user.id, role: user.role });

        return {
            accessToken,
            refreshToken,
            user: UserOutputMapper.toDto(user),
        };
    }
}
