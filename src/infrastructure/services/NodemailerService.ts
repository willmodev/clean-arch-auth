import nodemailer from 'nodemailer';
import { IMailService } from '@domain/interfaces/IMailService';
import { config } from '@config/env';

export class NodemailerService implements IMailService {
    private transporter: nodemailer.Transporter;

    constructor() {
        // Should be configured with real credentials in production
        this.transporter = nodemailer.createTransport({
            host: config.mail.host,
            port: 587,
            auth: {
                user: config.mail.user,
                pass: config.mail.pass,
            },
        });
    }

    async sendPasswordResetEmail(to: string, token: string): Promise<void> {
        const resetLink = `http://localhost:${config.port}/reset-password?token=${token}`;

        await this.transporter.sendMail({
            from: '"Auth System" <noreply@example.com>',
            to,
            subject: 'Password Reset Request',
            html: `
        <h1>Password Reset</h1>
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <a href="${resetLink}">${resetLink}</a>
        <p>If you didn't request this, please ignore this email.</p>
      `,
        });
    }
}
