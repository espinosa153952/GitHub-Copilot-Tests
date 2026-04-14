import { describe, expect, jest, test } from '@jest/globals';
import { HealthService } from '../../features/health/application/HealthService';

describe('HealthService', () => {
  test('delegates to repository fetchStatus', async () => {
    const repository = {
      fetchStatus: jest.fn().mockResolvedValue({
        status: 'ok',
        version: '0.1.0',
        timestamp: '2026-04-14T00:00:00.000Z'
      })
    };

    const service = new HealthService(repository as any);
    const result = await service.getHealth();

    expect(repository.fetchStatus).toHaveBeenCalled();
    expect(result).toEqual({
      status: 'ok',
      version: '0.1.0',
      timestamp: '2026-04-14T00:00:00.000Z'
    });
  });
});
