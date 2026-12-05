import type { messages } from './i18n/messages';
const scenes = [
  ['display-map', 'map'],
  ['block-timer', 'timer'],
  ['saved-setups', 'saved'],
  ['keyboard-shortcut', 'short'],
] as const;

export function screenshotsFor(copy: typeof messages.en.gallery) {
  return scenes.map(([id, key]) => ({
    id, label: copy[`${key}Title`], hint: copy[`${key}Hint`],
    description: copy[`${key}Description`], alt: copy[`${key}Alt`],
  }));
}
