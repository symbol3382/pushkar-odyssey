import { keyFromSelector, type TOptions } from 'i18next';
import { useTranslation } from 'react-i18next';
import common from '../locales/en/common';
import content from '../locales/en/content.json';

type Messages = typeof common & typeof content;

/** Resolves a clickable message path such as `($) => $.nav.home` to its key. */
export function messageKey(pick: (messages: Messages) => string): string {
  return keyFromSelector(pick as never);
}

export function useAppTranslation(ns: 'common' | 'content' | ['common', 'content'] = 'common') {
  const api = useTranslation(ns);

  function t(key: string, options?: TOptions): string;
  function t(pick: (messages: Messages) => string, options?: TOptions): string;
  function t(
    keyOrPick: string | ((messages: Messages) => string),
    options?: TOptions,
  ): string {
    const key = typeof keyOrPick === 'function' ? messageKey(keyOrPick) : keyOrPick;
    return api.t(key, options);
  }

  return { t, i18n: api.i18n };
}
