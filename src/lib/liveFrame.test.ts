import { describe, expect, it } from 'vitest';
import { freshUrl } from './liveFrame';

describe('freshUrl', () => {
  it('adds v= to a url without a query', () => {
    expect(freshUrl('https://a.b/x/', 5)).toBe('https://a.b/x/?v=5');
  });
  it('appends v= to a url that already has a query', () => {
    expect(freshUrl('https://a.b/x/?q=1', 5)).toBe('https://a.b/x/?q=1&v=5');
  });
});
