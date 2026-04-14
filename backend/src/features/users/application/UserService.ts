import { User } from '../domain/User';
import { UserRepositoryPort } from '../ports/UserRepositoryPort';
import { UserServicePort } from '../ports/UserServicePort';

export class UserService implements UserServicePort {
  constructor(private readonly repository: UserRepositoryPort) {}

  async getUsers(): Promise<User[]> {
    return this.repository.fetchAll();
  }

  async getUserById(id: string): Promise<User | null> {
    return this.repository.fetchById(id);
  }
}
