import app from './app';
import { connectDB } from '@infrastructure/database/sequelize';
import { config } from '@config/env';

const startServer = async () => {
    await connectDB();

    const server = app.listen(config.port, () => {
        console.log(`Server running on port ${config.port} in ${config.env} mode`);
    });

    // Handle Unhandled Rejections (e.g. failed DB connection after startup)
    process.on('unhandledRejection', (err: any) => {
        console.log('UNHANDLED REJECTION! 💥 Shutting down...');
        console.log(err.name, err.message);
        server.close(() => {
            process.exit(1);
        });
    });
};

// Handle Uncaught Exceptions
process.on('uncaughtException', (err: any) => {
    console.log('UNCAUGHT EXCEPTION! 💥 Shutting down...');
    console.log(err.name, err.message);
    process.exit(1);
});

startServer();
