import { IUserRepository } from '../../../domain/interfaces/IUserRepository';
import { IMailService } from '../../../domain/interfaces/IMailService';
import crypto from 'crypto';
import { Email } from '@domain/value-objects/Email';
import { RequestPasswordResetInputDto, RequestPasswordResetOutputDto } from '@application/dtos/auth/AuthDtos';

export class RequestPasswordResetUseCase {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly mailService: IMailService
    ) { }

    async execute(input: RequestPasswordResetInputDto): Promise<RequestPasswordResetOutputDto> {
        const email = Email.create(input.email);
        const user = await this.userRepository.findByEmail(email.value);

        if (!user) {
            return {
                message: 'If an account exists for this email, reset instructions have been sent',
            };
        }

        const resetToken = crypto.randomBytes(32).toString('hex');
        const passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');
        const passwordResetExpires = new Date(Date.now() + 10 * 60 * 1000);

        user.setPasswordResetToken(passwordResetToken, passwordResetExpires);
        await this.userRepository.update(user);

        await this.mailService.sendPasswordResetEmail(user.email, resetToken);

        return {
            message: 'If an account exists for this email, reset instructions have been sent',
        };
    }
}
