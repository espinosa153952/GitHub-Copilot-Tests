import crypto from 'crypto';

export class Password {
  private constructor(private readonly hashedValue: string, private readonly salt: string) {}

  static create(plainPassword: string): Password {
    if (plainPassword.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hashedValue = crypto.pbkdf2Sync(plainPassword, salt, 1000, 64, 'sha512').toString('hex');
    return new Password(hashedValue, salt);
  }

  static fromHash(hashedValue: string, salt: string): Password {
    return new Password(hashedValue, salt);
  }

  verify(plainPassword: string): boolean {
    const hash = crypto.pbkdf2Sync(plainPassword, this.salt, 1000, 64, 'sha512').toString('hex');
    return hash === this.hashedValue;
  }

  getHashedValue(): string {
    return this.hashedValue;
  }

  getSalt(): string {
    return this.salt;
  }
}