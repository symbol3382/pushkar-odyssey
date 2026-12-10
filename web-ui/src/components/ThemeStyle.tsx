import { useEffect } from 'react';
import { isSanityConfigured } from '../lib/sanity/config';
import { getAppTheme } from '../lib/sanity/content';
import { applyTheme, mapTheme } from '../lib/sanity/theme';

export function ThemeStyle() {
  useEffect(() => {
    if (!isSanityConfigured()) return;
    let active = true;
    getAppTheme()
      .then((raw) => {
        if (active) applyTheme(mapTheme(raw));
      })
      .catch(() => {
        if (active) applyTheme(mapTheme(null));
      });
    return () => {
      active = false;
    };
  }, []);

  return null;
}
