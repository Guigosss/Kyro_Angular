export const AVAILABLE_LANGS = ['fr', 'en'] as const;

export type Lang = (typeof AVAILABLE_LANGS)[number];

export const DEFAULT_LANG: Lang = 'fr';

export const LANG_STORAGE_KEY = 'kyro.lang';

export function isLang(value: string | null): value is Lang {
  return value !== null && (AVAILABLE_LANGS as readonly string[]).includes(value);
}

export function getInitialLang(): Lang {
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  if (isLang(saved)) {
    return saved;
  }
  const browser = navigator.language.slice(0, 2);
  return isLang(browser) ? browser : DEFAULT_LANG;
}
