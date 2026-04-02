import { SequelizeUserRepository } from '@infrastructure/repositories/SequelizeUserRepository';
import { JwtAuthService } from '@infrastructure/services/JwtService';
import { NodemailerService } from '@infrastructure/services/NodemailerService';
import { LoginUserUseCase } from '@application/use-cases/auth/LoginUserUseCase';
import { RefreshTokenUseCase } from '@application/use-cases/auth/RefreshTokenUseCase';
import { RequestPasswordResetUseCase } from '@application/use-cases/auth/RequestPasswordResetUseCase';
import { ResetPasswordUseCase } from '@application/use-cases/auth/ResetPasswordUseCase';
import { AuthController } from '@presentation/http/controllers/AuthController';

class Container {
    private static instance: Container;

    // Repositories
    public readonly userRepository: SequelizeUserRepository;

    // Services
    public readonly authService: JwtAuthService;
    public readonly mailService: NodemailerService;

    // Use Cases
    public readonly loginUseCase: LoginUserUseCase;
    public readonly refreshTokenUseCase: RefreshTokenUseCase;
    public readonly requestPasswordResetUseCase: RequestPasswordResetUseCase;
    public readonly resetPasswordUseCase: ResetPasswordUseCase;

    // Controllers
    public readonly authController: AuthController;

    private constructor() {
        // 1. Init Repositories & Services
        this.userRepository = new SequelizeUserRepository();
        this.authService = new JwtAuthService();
        this.mailService = new NodemailerService();

        // 2. Init Use Cases
        this.loginUseCase = new LoginUserUseCase(this.userRepository, this.authService);
        this.refreshTokenUseCase = new RefreshTokenUseCase(this.userRepository, this.authService);
        this.requestPasswordResetUseCase = new RequestPasswordResetUseCase(this.userRepository, this.mailService);
        this.resetPasswordUseCase = new ResetPasswordUseCase(this.userRepository, this.authService);

        // 3. Init Controllers
        this.authController = new AuthController(
            this.loginUseCase,
            this.refreshTokenUseCase,
            this.requestPasswordResetUseCase,
            this.resetPasswordUseCase
        );
    }

    public static getInstance(): Container {
        if (!Container.instance) {
            Container.instance = new Container();
        }
        return Container.instance;
    }
}

export const container = Container.getInstance();
