import { TokenRepository } from './ports/TokenRepository.ts';
import { UserRepository } from './ports/UserRepository.ts';
import { InvalidTokenError } from '../domain/InvalidTokenError.ts';

export class AuthenticateToken {
  constructor(
    private readonly tokenRepository: TokenRepository,
    private readonly userRepository: UserRepository
  ) {}

  async execute(token: string): Promise<{ id: string; email: string }> {
    const userId = await this.tokenRepository.findUserIdByToken(token);
    if (!userId) {
      throw new InvalidTokenError();
    }

    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new InvalidTokenError();
    }

    return { id: user.id, email: user.email.getValue() };
  }
}