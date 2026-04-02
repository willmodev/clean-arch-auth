import { User } from '@domain/entities/User';
import { Email } from '@domain/value-objects/Email';
import { UserModel } from '@infrastructure/models/UserModel';

interface UserPersistenceData {
    id: string;
    email: string;
    password: string;
    role: string;
    passwordResetToken?: string;
    passwordResetExpires?: Date;
}

export class UserPersistenceMapper {
    static toDomain(userModel: UserModel): User {
        return User.rehydrate({
            id: userModel.id,
            email: Email.create(userModel.email),
            passwordHash: userModel.password,
            role: userModel.role,
            passwordResetToken: userModel.passwordResetToken,
            passwordResetExpires: userModel.passwordResetExpires,
            createdAt: userModel.createdAt,
            updatedAt: userModel.updatedAt,
        });
    }

    static toPersistence(user: User): UserPersistenceData {
        return {
            id: user.id,
            email: user.email,
            password: user.passwordHash,
            role: user.role,
            passwordResetToken: user.passwordResetToken,
            passwordResetExpires: user.passwordResetExpires,
        };
    }
}
