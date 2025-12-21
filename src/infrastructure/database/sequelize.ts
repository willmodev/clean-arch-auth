import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import path from 'path';

// Load env vars
dotenv.config();

const dbName = process.env.DB_NAME || 'auth_db';
const dbUser = process.env.DB_USER || 'postgres';
const dbPass = process.env.DB_PASS || 'postgres';
const dbHost = process.env.DB_HOST || 'localhost';
const dbDriver = (process.env.DB_DRIVER as any) || 'postgres';

export const sequelize = new Sequelize(dbName, dbUser, dbPass, {
    host: dbHost,
    dialect: dbDriver,
    logging: false, // set to console.log to see queries
});

export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connection has been established successfully.');
        // await sequelize.sync(); // Be careful with this in production
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        process.exit(1);
    }
};
