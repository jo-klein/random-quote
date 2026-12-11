// The Tests and hosting card's unit test: proves the unit job runs.
// Card 1 replaces the placeholder page, and this test with it.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync(new URL('../../site/index.html', import.meta.url), 'utf8');

describe('placeholder page', () => {
  it('says the site is coming', () => {
    expect(html).toMatch(/coming/i);
  });

  it('is set up for phones', () => {
    expect(html).toContain('name="viewport"');
  });
});
