// PRD 5.3 The quote list and 5.4 Short and public domain (TDD test plan).
import { describe, expect, it } from 'vitest';
import { quotes } from '../../site/quotes.js';

describe('the quote list', () => {
  it('has exactly 20 entries', () => {
    expect(quotes).toHaveLength(20);
  });

  it('fills text, author, died and source for every entry', () => {
    for (const quote of quotes) {
      expect(typeof quote.text).toBe('string');
      expect(quote.text.trim()).not.toBe('');
      expect(typeof quote.author).toBe('string');
      expect(quote.author.trim()).not.toBe('');
      expect(Number.isInteger(quote.died)).toBe(true);
      expect(typeof quote.source).toBe('string');
      expect(quote.source.startsWith('https://en.wikiquote.org/')).toBe(true);
    }
  });

  it('has no two quotes the same', () => {
    const texts = quotes.map((quote) => quote.text.trim().toLowerCase());
    expect(new Set(texts).size).toBe(texts.length);
  });
});

describe('short and public domain', () => {
  it('keeps every quote at most 120 characters', () => {
    for (const quote of quotes) {
      expect(quote.text.length, quote.text).toBeLessThanOrEqual(120);
    }
  });

  it('has every author dead before 1956', () => {
    for (const quote of quotes) {
      expect(quote.died, quote.author).toBeLessThan(1956);
    }
  });
});
