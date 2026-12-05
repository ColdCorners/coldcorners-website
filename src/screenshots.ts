import { messages } from './i18n/messages';
import type { Locale } from './i18n/routing';

const localizedMaps = new Set(Object.keys(import.meta.glob('/public/screenshots/*/corner-map.webp')));
const scenes = [
  ['display-map', 'map'],
  ['block-timer', 'timer'],
  ['saved-setups', 'saved'],
  ['keyboard-shortcut', 'short'],
] as const;

export function screenshotPath(locale: Locale, file: string) {
  if (localizedMaps.has(`/public/screenshots/${locale}/corner-map.webp`)) return `/screenshots/${locale}/${file}`;
  return file === 'corner-map.webp' ? '/corner-map.webp' : `/screenshots/${file}`;
}

export function screenshotsFor(locale: Locale) {
  const copy = messages[locale].gallery;
  return scenes.map(([id, key]) => ({
    id, image: screenshotPath(locale, id),
    label: copy[`${key}Title`], hint: copy[`${key}Hint`],
    description: copy[`${key}Description`], alt: copy[`${key}Alt`],
  }));
}
