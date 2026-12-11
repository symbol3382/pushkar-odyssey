import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enCommon from '../locales/en/common.json';
import enContent from '../locales/en/content.json';

void i18n.use(initReactI18next).init({
  resources: {
    en: { common: enCommon, content: enContent },
  },
  lng: 'en',
  fallbackLng: 'en',
  supportedLngs: ['en'],
  ns: ['common', 'content'],
  defaultNS: 'common',
  interpolation: { escapeValue: false },
  returnNull: false,
});

export default i18n;
