import { messageKey } from '../i18n/useAppTranslation';
import { catalogs } from './catalogs';

export const nav = {
  primary: [
    { labelKey: messageKey(($) => $.nav.home), to: '/' },
    { labelKey: messageKey(($) => $.nav.works), to: '/works' },
    { labelKey: messageKey(($) => $.nav.history), to: '/history' },
    { labelKey: messageKey(($) => $.nav.contact), to: '/contact' },
  ],
  explore: catalogs.map((catalog) => ({ labelKey: catalog.copy.nav, to: catalog.path })),
  footer: [
    ...catalogs.map((catalog) => ({ labelKey: catalog.copy.nav, to: catalog.path })),
    { labelKey: messageKey(($) => $.nav.works), to: '/works' },
    { labelKey: messageKey(($) => $.nav.history), to: '/history' },
    { labelKey: messageKey(($) => $.nav.footerContact), to: '/contact' },
  ],
} as const;
