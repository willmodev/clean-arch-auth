import { IUserRepository } from '../../domain/interfaces/IUserRepository';
import { UserModel } from '../models/UserModel';

export class SequelizeUserRepository implements IUserRepository {
    async findByEmail(email: string): Promise<any> {
        return await UserModel.findOne({ where: { email } });
    }

    async findById(id: string): Promise<any> {
        return await UserModel.findByPk(id);
    }

    async save(user: any): Promise<void> {
        // In a real generic repo, we might need to map Domain User to Sequelize Model.
        // Checking if user is a Sequelize Model instance or a plain object
        if (user instanceof UserModel) {
            await user.save();
        } else {
            await UserModel.create(user);
        }
    }

    async update(user: any): Promise<void> {
        if (user instanceof UserModel) {
            await user.save();
        } else {
            // Fallback or error
        }
    }

    // Helper for reset token query
    async findByResetToken(token: string): Promise<any> {
        return await UserModel.findOne({ where: { passwordResetToken: token } }); // Logic might allow checking expiry date in query
    }
}
