import { IUserRepository } from '../../../domain/interfaces/IUserRepository';
import { IMailService } from '../../../domain/interfaces/IMailService';
import crypto from 'crypto';

export class RequestPasswordResetUseCase {
    constructor(
        private userRepository: IUserRepository,
        private mailService: IMailService
    ) { }

    async execute(email: string) {
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            // Don't reveal user existence
            return;
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(32).toString('hex');
        // const passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');

        // Save token to user DB with expiration...
        // user.passwordResetToken = passwordResetToken
        // await this.userRepository.save(user);

        await this.mailService.sendPasswordResetEmail(user.email, resetToken);
    }
}
