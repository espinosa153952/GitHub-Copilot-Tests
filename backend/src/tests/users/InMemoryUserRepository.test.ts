import { describe, expect, test } from '@jest/globals';
import { InMemoryUserRepository } from '../../features/users/adapters/out/InMemoryUserRepository';

describe('InMemoryUserRepository', () => {
  test('returns all users', async () => {
    const repository = new InMemoryUserRepository();
    const result = await repository.fetchAll();

    expect(result).toEqual([
      { id: '1', name: 'María López', email: 'maria@example.com' },
      { id: '2', name: 'Carlos Ruiz', email: 'carlos@example.com' }
    ]);
  });

  test('returns null when user id is not found', async () => {
    const repository = new InMemoryUserRepository();
    const result = await repository.fetchById('99');

    expect(result).toBeNull();
  });
});
