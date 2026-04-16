export interface TokenRepository {
  save(token: string, userId: string): Promise<void>;
  findUserIdByToken(token: string): Promise<string | null>;
}