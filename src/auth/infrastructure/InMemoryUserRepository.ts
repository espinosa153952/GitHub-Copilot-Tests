import { User } from '../domain/User.ts';
import { UserRepository } from '../application/ports/UserRepository.ts';

export class InMemoryUserRepository implements UserRepository {
  private users: User[] = [];

  async save(user: User): Promise<void> {
    this.users.push(user);
  }
  async findById(id: string): Promise<User | null> {
    return this.users.find(user => user.id === id) || null;
  }
  async findByEmail(email: string): Promise<User | null> {
    return this.users.find(user => user.email.getValue() === email) || null;
  }

  async existsByEmail(email: string): Promise<boolean> {
    return this.users.some(user => user.email.getValue() === email);
  }
}