import { describe, expect, jest, test } from '@jest/globals';
import { UserController } from '../../features/users/adapters/in/UserController';
import { createRequest, createResponse } from '../testUtils';

describe('UserController', () => {
  test('returns a list of users', async () => {
    const userService = {
      getUsers: jest.fn().mockResolvedValue([
        { id: '1', name: 'María López', email: 'maria@example.com' }
      ])
    };
    const controller = new UserController(userService as any);
    const { res, json } = createResponse();

    await controller.getUsers(createRequest(), res);

    expect(userService.getUsers).toHaveBeenCalled();
    expect(json).toHaveBeenCalledWith([
      { id: '1', name: 'María López', email: 'maria@example.com' }
    ]);
  });

  test('returns 404 when user is not found', async () => {
    const userService = {
      getUsers: jest.fn(),
      getUserById: jest.fn().mockResolvedValue(null)
    };
    const controller = new UserController(userService as any);
    const { res, status, json } = createResponse();

    await controller.getUserById(createRequest({ id: '99' }), res);

    expect(userService.getUserById).toHaveBeenCalledWith('99');
    expect(status).toHaveBeenCalledWith(404);
    expect(json).toHaveBeenCalledWith({ error: 'Usuario no encontrado' });
  });
});
