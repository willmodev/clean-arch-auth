import { User } from '@domain/entities/User';
import { UserOutputDto } from '@application/dtos/auth/AuthDtos';

export class UserOutputMapper {
    static toDto(user: User): UserOutputDto {
        return {
            id: user.id,
            email: user.email,
            role: user.role,
        };
    }
}
