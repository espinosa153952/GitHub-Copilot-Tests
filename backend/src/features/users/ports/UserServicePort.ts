import { User } from '../domain/User';

export interface UserServicePort {
  getUsers(): Promise<User[]>;
  getUserById(id: string): Promise<User | null>;
}
