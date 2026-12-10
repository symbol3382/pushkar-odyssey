import { describe, expect, it } from 'vitest';
import { mapTheme } from './theme';

describe('mapTheme', () => {
  it('turns published hex, font, and radius values into CSS variables', () => {
    const theme = mapTheme({
      values: {
        page: { hex: '#112233' },
        gold: { hex: '#ABCDEF' },
        fontDisplay: 'Playfair Display, serif',
        fontScript: '"Great Vibes", cursive',
        radiusCard: '1.5rem',
        radiusPill: '999px',
        fontStylesheetUrl: 'https://fonts.example.com/css2?family=Playfair+Display',
      },
    });

    expect(theme.variables['--color-navy']).toBe('#112233');
    expect(theme.variables['--color-gold']).toBe('#ABCDEF');
    expect(theme.variables['--font-display']).toBe('Playfair Display, serif');
    expect(theme.variables['--font-script']).toBe('"Great Vibes", cursive');
    expect(theme.variables['--radius-card']).toBe('1.5rem');
    expect(theme.variables['--radius-pill']).toBe('999px');
    expect(theme.fontStylesheetUrl).toBe(
      'https://fonts.example.com/css2?family=Playfair+Display',
    );
  });

  it('keeps defaults when a value is missing or invalid', () => {
    const theme = mapTheme({
      values: {
        page: { hex: 'navy' },
        gold: { hex: '#12' },
        fontSans: 'bad; font',
        fontDisplay: '   ',
        radiusButton: 'huge',
        radiusCard: '1.25',
        fontStylesheetUrl: 'http://fonts.example.com/css',
      },
    });

    expect(theme.variables['--color-navy']).toBeNull();
    expect(theme.variables['--color-gold']).toBeNull();
    expect(theme.variables['--font-sans']).toBeNull();
    expect(theme.variables['--font-display']).toBeNull();
    expect(theme.variables['--radius-button']).toBeNull();
    expect(theme.variables['--radius-card']).toBeNull();
    expect(theme.fontStylesheetUrl).toBeNull();
  });

  it('returns empty overrides when no theme is published', () => {
    const theme = mapTheme(null);
    expect(Object.values(theme.variables).every((value) => value === null)).toBe(true);
    expect(theme.fontStylesheetUrl).toBeNull();
  });
});
