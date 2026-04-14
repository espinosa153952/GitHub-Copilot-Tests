import { User } from '../domain/User';

export interface UserRepositoryPort {
  fetchAll(): Promise<User[]>;
  fetchById(id: string): Promise<User | null>;
}
