import { describe, expect, jest, test } from '@jest/globals';
import { UserService } from '../../features/users/application/UserService';

describe('UserService', () => {
  test('returns users from repository', async () => {
    const repository = {
      fetchAll: jest.fn().mockResolvedValue([
        { id: '1', name: 'María López', email: 'maria@example.com' }
      ]),
      fetchById: jest.fn()
    };

    const service = new UserService(repository as any);
    const users = await service.getUsers();

    expect(repository.fetchAll).toHaveBeenCalled();
    expect(users).toEqual([
      { id: '1', name: 'María López', email: 'maria@example.com' }
    ]);
  });

  test('returns null when repository has no user by id', async () => {
    const repository = {
      fetchAll: jest.fn(),
      fetchById: jest.fn().mockResolvedValue(null)
    };

    const service = new UserService(repository as any);
    const result = await service.getUserById('99');

    expect(repository.fetchById).toHaveBeenCalledWith('99');
    expect(result).toBeNull();
  });
});
