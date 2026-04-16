import crypto from 'crypto';
import { User } from '../domain/User.ts';
import { Email } from '../domain/Email.ts';
import { Password } from '../domain/Password.ts';
import { UserAlreadyExistsError } from '../domain/UserAlreadyExistsError.ts';
import { UserRepository } from './ports/UserRepository.ts';

export class RegisterUser {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(email: string, password: string): Promise<{ id: string; email: string }> {
    const emailVO = Email.create(email);
    const passwordVO = Password.create(password);

    const exists = await this.userRepository.existsByEmail(email);
    if (exists) {
      throw new UserAlreadyExistsError(email);
    }

    const id = crypto.randomUUID();
    const user = User.create(id, emailVO, passwordVO);

    await this.userRepository.save(user);

    return { id, email };
  }
}