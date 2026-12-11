export type LocaleValue<T> = { en?: T | null } | null | undefined;

function hasValue<T>(value: T | null | undefined): value is T {
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return value != null;
}

export function pickLocale<T>(field: LocaleValue<T>, language?: string): T | undefined {
  void language;
  if (!field || !hasValue(field.en)) return undefined;
  return field.en;
}

export function pickText(field: LocaleValue<string>, language?: string): string {
  const value = pickLocale(field, language);
  return typeof value === 'string' ? value.trim() : '';
}
