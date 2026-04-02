import dotenv from 'dotenv';
import path from 'path';

// Load .env based on NODE_ENV (although simple usage just loads .env)
dotenv.config();

export const config = {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '3000', 10),
    db: {
        name: process.env.DB_NAME || 'auth_db',
        user: process.env.DB_USER || 'postgres',
        pass: process.env.DB_PASS || 'postgres',
        host: process.env.DB_HOST || 'localhost',
        driver: process.env.DB_DRIVER || 'postgres',
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'secret',
        expiresIn: process.env.JWT_EXPIRES_IN || '15m',
        refreshSecret: process.env.REFRESH_TOKEN_SECRET || 'refresh_secret',
        refreshExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d',
    },
    mail: {
        host: process.env.MAIL_HOST || 'smtp.ethereal.email',
        user: process.env.MAIL_USER || 'ethereal_user',
        pass: process.env.MAIL_PASS || 'ethereal_pass',
    }
};
