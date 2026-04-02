import { Sequelize, Dialect } from 'sequelize';
import { config } from '@config/env';

export const sequelize = new Sequelize(
    config.db.name,
    config.db.user,
    config.db.pass,
    {
        host: config.db.host,
        dialect: config.db.driver as Dialect,
        logging: false, // set to console.log to see queries
    }
);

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
