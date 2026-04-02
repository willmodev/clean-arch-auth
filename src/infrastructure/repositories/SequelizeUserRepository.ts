import { AppError } from '@domain/exceptions/AppError';
import { IUserRepository } from '@domain/interfaces/IUserRepository';
import { User } from '@domain/entities/User';
import { UserModel } from '@infrastructure/models/UserModel';
import { UserPersistenceMapper } from '@infrastructure/mappers/UserPersistenceMapper';

export class SequelizeUserRepository implements IUserRepository {
    async findByEmail(email: string): Promise<User | null> {
        const userModel = await UserModel.findOne({ where: { email } });
        return userModel ? UserPersistenceMapper.toDomain(userModel) : null;
    }

    async findById(id: string): Promise<User | null> {
        const userModel = await UserModel.findByPk(id);
        return userModel ? UserPersistenceMapper.toDomain(userModel) : null;
    }

    async save(user: User): Promise<User> {
        const persistenceData = UserPersistenceMapper.toPersistence(user);
        const userModel = await UserModel.create(persistenceData);
        return UserPersistenceMapper.toDomain(userModel);
    }

    async update(user: User): Promise<User> {
        const persistenceData = UserPersistenceMapper.toPersistence(user);

        await UserModel.update(persistenceData, {
            where: { id: user.id },
        });

        const updatedModel = await UserModel.findByPk(user.id);
        if (!updatedModel) {
            throw new AppError('Failed to update user', 500);
        }

        return UserPersistenceMapper.toDomain(updatedModel);
    }

    async findByResetToken(token: string): Promise<User | null> {
        const userModel = await UserModel.findOne({ where: { passwordResetToken: token } });
        return userModel ? UserPersistenceMapper.toDomain(userModel) : null;
    }
}
