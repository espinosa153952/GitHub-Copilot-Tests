import { UserRepository } from './ports/UserRepository.ts';
import { TokenRepository } from './ports/TokenRepository.ts';
import { InvalidCredentialsError } from '../domain/InvalidCredentialsError.ts';
import { Token } from '../domain/Token.ts';

export class LoginUser {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly tokenRepository: TokenRepository
  ) {}

  async execute(email: string, password: string): Promise<{ token: string; userId: string }> {
    const user = await this.userRepository.findByEmail(email);
    if (!user || !user.password.verify(password)) {
      throw new InvalidCredentialsError();
    }

    const token = Token.generate();
    await this.tokenRepository.save(token.getValue(), user.id);

    return { token: token.getValue(), userId: user.id };
  }
}