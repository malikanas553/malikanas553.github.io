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

import { pageLooksReal } from './liveFrame';
const frame = (title: string, text: string) => ({ contentDocument: { title, body: { innerText: text } } }) as unknown as HTMLIFrameElement;

describe('pageLooksReal', () => {
  it('rejects a GitHub Pages 404', () => expect(pageLooksReal(frame('Page not found · GitHub Pages', 'File not found'))).toBe(false));
  it('rejects an empty page', () => expect(pageLooksReal(frame('', ''))).toBe(false));
  it('accepts the real site', () => expect(pageLooksReal(frame('URIT', 'The Modern Title And Closing Experience '.repeat(3)))).toBe(true));
  it('trusts a cross-origin frame it cannot read', () => expect(pageLooksReal({ get contentDocument() { throw new Error('blocked'); } } as unknown as HTMLIFrameElement)).toBe(true));
});
