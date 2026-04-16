import crypto from 'crypto';

export class Token {
  private constructor(private readonly value: string) {}

  static generate(): Token {
    const value = crypto.randomUUID();
    return new Token(value);
  }

  static fromString(value: string): Token {
    return new Token(value);
  }

  getValue(): string {
    return this.value;
  }
}