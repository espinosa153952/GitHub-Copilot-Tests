import { Email } from './Email.ts';
import { Password } from './Password.ts';

export class User {
  constructor(
    public readonly id: string,
    public readonly email: Email,
    public readonly password: Password
  ) {}

  static create(id: string, email: Email, password: Password): User {
    return new User(id, email, password);
  }
}