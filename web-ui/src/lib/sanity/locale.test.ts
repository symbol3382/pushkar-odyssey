import { describe, expect, it } from 'vitest';
import { pickText } from './locale';

describe('pickText', () => {
  it('uses the English text only', () => {
    expect(pickText({ en: 'Hello' }, 'en')).toBe('Hello');
    expect(pickText({ en: 'Hello' }, 'fr')).toBe('Hello');
    expect(pickText({ en: '  ' }, 'en')).toBe('');
    expect(pickText(null)).toBe('');
  });
});
