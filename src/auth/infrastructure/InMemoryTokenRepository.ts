import { TokenRepository } from '../application/ports/TokenRepository.ts';

export class InMemoryTokenRepository implements TokenRepository {
  private tokens: Map<string, string> = new Map(); // token -> userId

  async save(token: string, userId: string): Promise<void> {
    this.tokens.set(token, userId);
  }

  async findUserIdByToken(token: string): Promise<string | null> {
    return this.tokens.get(token) || null;
  }
}