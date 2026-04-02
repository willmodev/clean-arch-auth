import { AppError } from '@domain/exceptions/AppError';

export class Password {
    private constructor(private readonly _value: string) { }

    static create(rawPassword: string): Password {
        if (!rawPassword || rawPassword.trim().length < 8) {
            throw new AppError('Password must contain at least 8 characters', 400);
        }

        return new Password(rawPassword);
    }

    get value(): string {
        return this._value;
    }
}
