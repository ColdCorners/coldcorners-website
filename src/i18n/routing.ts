export const languages = [
  { code: 'en', name: 'English', tag: 'en', html: 'en', og: 'en_US' },
  { code: 'de', name: 'Deutsch', tag: 'de', html: 'de', og: 'de_DE' },
  { code: 'es', name: 'Español', tag: 'es', html: 'es', og: 'es_ES' },
  { code: 'fr', name: 'Français', tag: 'fr', html: 'fr', og: 'fr_FR' },
  { code: 'pt-br', name: 'Português do Brasil', tag: 'pt-BR', html: 'pt-BR', og: 'pt_BR' },
  { code: 'uk', name: 'Українська', tag: 'uk', html: 'uk', og: 'uk_UA' },
  { code: 'ko', name: '한국어', tag: 'ko', html: 'ko', og: 'ko_KR' },
  { code: 'zh', name: '中文', tag: 'zh', html: 'zh-Hans', og: 'zh_CN' },
  { code: 'ja', name: '日本語', tag: 'ja', html: 'ja', og: 'ja_JP' },
] as const;

export type Locale = (typeof languages)[number]['code'];
export const pages = ['home', 'faq', 'support', 'privacy-policy', 'terms-of-service'] as const;
export type Page = (typeof pages)[number] | '404';

export function languageFor(locale: Locale) {
  return languages.find(language => language.code === locale)!;
}

export function pagePath(locale: Locale, page: Page = 'home') {
  const prefix = locale === 'en' ? '/' : `/${locale}/`;
  return page === 'home' ? prefix : `${prefix}${page}/`;
}

export function allLocalePaths() {
  return languages.map(({ code: locale }) => ({
    params: { locale: locale === 'en' ? undefined : locale }, props: { locale },
  }));
}

export function translatedHomePaths() {
  return languages.filter(language => language.code !== 'en')
    .map(({ code: locale }) => ({ params: { locale }, props: { locale } }));
}
