import { describe, expect, test } from '@jest/globals';
import { InMemoryHealthRepository } from '../../features/health/adapters/out/InMemoryHealthRepository';

describe('InMemoryHealthRepository', () => {
  test('returns a health object with valid timestamp', async () => {
    const repository = new InMemoryHealthRepository();
    const result = await repository.fetchStatus();

    expect(result.status).toBe('ok');
    expect(result.version).toBe('0.1.0');
    expect(new Date(result.timestamp).toString()).not.toBe('Invalid Date');
  });
});
