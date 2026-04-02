import jwt, { SignOptions } from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { IAuthService, ITokenPayload } from '@domain/interfaces/IAuthService';
import { config } from '@config/env';

export class JwtAuthService implements IAuthService {
    private readonly jwtSecret: string;
    private readonly jwtExpiresIn: string;
    private readonly refreshSecret: string;
    private readonly refreshExpiresIn: string;

    constructor() {
        this.jwtSecret = config.jwt.secret;
        this.jwtExpiresIn = config.jwt.expiresIn;
        this.refreshSecret = config.jwt.refreshSecret;
        this.refreshExpiresIn = config.jwt.refreshExpiresIn;
    }

    async hashPassword(password: string): Promise<string> {
        return await bcrypt.hash(password, 12);
    }

    async comparePassword(password: string, hash: string): Promise<boolean> {
        return await bcrypt.compare(password, hash);
    }

    generateAccessToken(payload: ITokenPayload): string {
        const options: SignOptions = { expiresIn: this.jwtExpiresIn as any };
        return jwt.sign({ ...payload }, this.jwtSecret, options);
    }

    generateRefreshToken(payload: ITokenPayload): string {
        const options: SignOptions = { expiresIn: this.refreshExpiresIn as any };
        return jwt.sign({ ...payload }, this.refreshSecret, options);
    }

    verifyAccessToken(token: string): ITokenPayload | null {
        try {
            return jwt.verify(token, this.jwtSecret) as ITokenPayload;
        } catch (error) {
            return null;
        }
    }

    verifyRefreshToken(token: string): ITokenPayload | null {
        try {
            return jwt.verify(token, this.refreshSecret) as ITokenPayload;
        } catch (error) {
            return null;
        }
    }
}
