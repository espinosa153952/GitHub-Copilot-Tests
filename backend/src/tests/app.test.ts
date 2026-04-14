import { describe, expect, test } from '@jest/globals';
import app from '../app';

describe('App', () => {
  test('exports an Express application', () => {
    expect(app).toBeDefined();
    expect(typeof app.use).toBe('function');
    expect(typeof app.get).toBe('function');
  });
});