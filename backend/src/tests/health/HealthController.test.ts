import { describe, expect, jest, test } from '@jest/globals';
import { HealthController } from '../../features/health/adapters/in/HealthController';
import { createRequest, createResponse } from '../testUtils';

describe('HealthController', () => {
  test('returns health payload from service', async () => {
    const healthService = {
      getHealth: jest.fn().mockResolvedValue({
        status: 'ok',
        version: '0.1.0',
        timestamp: '2026-04-14T00:00:00.000Z'
      })
    };

    const controller = new HealthController(healthService as any);
    const { res, json } = createResponse();

    await controller.getHealth(createRequest(), res);

    expect(healthService.getHealth).toHaveBeenCalled();
    expect(json).toHaveBeenCalledWith({
      status: 'ok',
      version: '0.1.0',
      timestamp: '2026-04-14T00:00:00.000Z'
    });
  });
});
