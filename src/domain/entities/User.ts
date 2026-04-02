import { Email } from '@domain/value-objects/Email';

interface UserProps {
    id: string;
    email: Email;
    passwordHash: string;
    role: string;
    passwordResetToken?: string;
    passwordResetExpires?: Date;
    createdAt?: Date;
    updatedAt?: Date;
}

interface NewUserProps {
    id: string;
    email: string | Email;
    passwordHash: string;
    role?: string;
    passwordResetToken?: string;
    passwordResetExpires?: Date;
    createdAt?: Date;
    updatedAt?: Date;
}

export class User {
    private constructor(private readonly props: UserProps) { }

    static create(props: NewUserProps): User {
        return new User({
            id: props.id,
            email: props.email instanceof Email ? props.email : Email.create(props.email),
            passwordHash: props.passwordHash,
            role: props.role ?? 'user',
            passwordResetToken: props.passwordResetToken,
            passwordResetExpires: props.passwordResetExpires,
            createdAt: props.createdAt,
            updatedAt: props.updatedAt,
        });
    }

    static rehydrate(props: UserProps): User {
        return new User(props);
    }

    get id(): string {
        return this.props.id;
    }

    get email(): string {
        return this.props.email.value;
    }

    get emailVO(): Email {
        return this.props.email;
    }

    get passwordHash(): string {
        return this.props.passwordHash;
    }

    get role(): string {
        return this.props.role;
    }

    get passwordResetToken(): string | undefined {
        return this.props.passwordResetToken;
    }

    get passwordResetExpires(): Date | undefined {
        return this.props.passwordResetExpires;
    }

    get createdAt(): Date | undefined {
        return this.props.createdAt;
    }

    get updatedAt(): Date | undefined {
        return this.props.updatedAt;
    }

    updatePasswordHash(newPasswordHash: string): void {
        this.props.passwordHash = newPasswordHash;
    }

    setPasswordResetToken(token: string, expiresAt: Date): void {
        this.props.passwordResetToken = token;
        this.props.passwordResetExpires = expiresAt;
    }

    clearPasswordResetToken(): void {
        this.props.passwordResetToken = undefined;
        this.props.passwordResetExpires = undefined;
    }

    isPasswordResetTokenExpired(referenceDate: Date = new Date()): boolean {
        if (!this.props.passwordResetExpires) {
            return true;
        }

        return this.props.passwordResetExpires.getTime() < referenceDate.getTime();
    }
}
