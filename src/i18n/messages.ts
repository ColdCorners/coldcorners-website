import en from './en.json';
import de from './de.json';
import es from './es.json';
import fr from './fr.json';
import ptBR from './pt-br.json';
import uk from './uk.json';
import ko from './ko.json';
import zh from './zh.json';
import ja from './ja.json';
import type { Locale } from './routing';

export const messages = {
  en, de, es, fr, 'pt-br': ptBR, uk, ko, zh, ja,
} satisfies Record<Locale, typeof en>;
