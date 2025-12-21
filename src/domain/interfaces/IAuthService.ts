export interface ITokenPayload {
    userId: string;
    role?: string;
}

export interface IAuthService {
    hashPassword(password: string): Promise<string>;
    comparePassword(password: string, hash: string): Promise<boolean>;
    generateAccessToken(payload: ITokenPayload): string;
    generateRefreshToken(payload: ITokenPayload): string;
    verifyAccessToken(token: string): ITokenPayload | null;
    verifyRefreshToken(token: string): ITokenPayload | null;
}
