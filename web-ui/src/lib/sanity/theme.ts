import type { RawAppTheme, RawThemeValues } from './types';

const HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const LENGTH = /^(?:\d+|\d*\.\d+)(?:px|rem|em|%)$/;
const FONT = /^[A-Za-z0-9 ,.'"_()-]{1,180}$/;

const colorVars = {
  page: '--color-navy',
  pageDeep: '--color-navy-deep',
  surface: '--color-surface',
  gold: '--color-gold',
  goldHover: '--color-gold-hover',
  cream: '--color-cream',
  creamMuted: '--color-cream-muted',
  sand: '--color-sand',
  ink: '--color-ink',
  border: '--color-border',
  header: '--color-header',
  footer: '--color-footer',
} as const;

const fontVars = {
  fontSans: '--font-sans',
  fontDisplay: '--font-display',
  fontScript: '--font-script',
} as const;

const radiusVars = {
  radiusCard: '--radius-card',
  radiusButton: '--radius-button',
  radiusPill: '--radius-pill',
} as const;

export interface ThemeApplication {
  variables: Record<string, string | null>;
  fontStylesheetUrl: string | null;
}

function readColor(value: unknown): string | null {
  if (typeof value === 'string') return HEX.test(value) ? value : null;
  if (!value || typeof value !== 'object' || !('hex' in value)) return null;
  const hex = value.hex;
  return typeof hex === 'string' && HEX.test(hex) ? hex : null;
}

function readFont(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!FONT.test(trimmed) || !/[A-Za-z]/.test(trimmed)) return null;
  return trimmed;
}

function readLength(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return LENGTH.test(trimmed) ? trimmed : null;
}

function readStylesheet(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:') return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function mapTheme(raw: RawAppTheme | null | undefined): ThemeApplication {
  const values: RawThemeValues = raw?.values ?? {};
  const variables: Record<string, string | null> = {};

  for (const [field, cssVar] of Object.entries(colorVars)) {
    variables[cssVar] = readColor(values[field as keyof typeof colorVars]);
  }
  for (const [field, cssVar] of Object.entries(fontVars)) {
    variables[cssVar] = readFont(values[field as keyof typeof fontVars]);
  }
  for (const [field, cssVar] of Object.entries(radiusVars)) {
    variables[cssVar] = readLength(values[field as keyof typeof radiusVars]);
  }

  return {
    variables,
    fontStylesheetUrl: readStylesheet(values.fontStylesheetUrl),
  };
}

const FONT_LINK_ID = 'app-theme-fonts';

export function applyTheme(theme: ThemeApplication) {
  const root = document.documentElement;
  for (const [name, value] of Object.entries(theme.variables)) {
    if (value) root.style.setProperty(name, value);
    else root.style.removeProperty(name);
  }

  const existing = document.getElementById(FONT_LINK_ID);
  if (!theme.fontStylesheetUrl) {
    existing?.remove();
    return;
  }
  if (existing instanceof HTMLLinkElement && existing.href === theme.fontStylesheetUrl) return;
  existing?.remove();
  const link = document.createElement('link');
  link.id = FONT_LINK_ID;
  link.rel = 'stylesheet';
  link.href = theme.fontStylesheetUrl;
  document.head.appendChild(link);
}
