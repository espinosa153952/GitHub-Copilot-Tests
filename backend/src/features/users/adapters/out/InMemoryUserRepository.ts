import { User } from '../../domain/User';
import { UserRepositoryPort } from '../../ports/UserRepositoryPort';

export class InMemoryUserRepository implements UserRepositoryPort {
  private readonly users: User[] = [
    { id: '1', name: 'María López', email: 'maria@example.com' },
    { id: '2', name: 'Carlos Ruiz', email: 'carlos@example.com' }
  ];

  async fetchAll(): Promise<User[]> {
    return this.users;
  }

  async fetchById(id: string): Promise<User | null> {
    return this.users.find(user => user.id === id) ?? null;
  }
}
