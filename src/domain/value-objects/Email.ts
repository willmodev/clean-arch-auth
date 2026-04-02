import { AppError } from '@domain/exceptions/AppError';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class Email {
    private constructor(private readonly _value: string) { }

    static create(rawEmail: string): Email {
        const normalizedEmail = rawEmail?.trim().toLowerCase();

        if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
            throw new AppError('Invalid email format', 400);
        }

        return new Email(normalizedEmail);
    }

    get value(): string {
        return this._value;
    }

    equals(other: Email): boolean {
        return this.value === other.value;
    }
}
