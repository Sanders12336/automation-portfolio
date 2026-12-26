import en from "./en";
import uk from "./uk";
import ru from "./ru";

const translations = {
  en,
  uk,
  ru,
};

export type Locale = keyof typeof translations;

export function getTranslations(locale?: string) {
  if (locale && locale in translations) {
    return translations[locale as Locale];
  }

  return translations.en;
}