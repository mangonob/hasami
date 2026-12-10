export const languages = [
  ["zh-Hans", "简体中文"], ["en", "English"], ["zh-Hant", "繁體中文"],
  ["ja", "日本語"], ["ko", "한국어"], ["de", "Deutsch"], ["fr", "Français"],
  ["es-ES", "Español (España)"], ["es-419", "Español (Latinoamérica)"],
  ["pt-BR", "Português (Brasil)"], ["pt-PT", "Português (Portugal)"],
  ["it", "Italiano"], ["nl", "Nederlands"], ["da", "Dansk"], ["sv", "Svenska"],
  ["fi", "Suomi"], ["pl", "Polski"], ["cs", "Čeština"], ["hu", "Magyar"],
  ["ro", "Română"], ["el", "Ελληνικά"], ["ru", "Русский"], ["uk", "Українська"],
  ["tr", "Türkçe"], ["ar", "العربية"], ["th", "ไทย"], ["vi", "Tiếng Việt"],
  ["id", "Bahasa Indonesia"],
] as const;

export type Locale = (typeof languages)[number][0];

export function isLocale(value: string | null): value is Locale {
  return languages.some(([code]) => code === value);
}

export function resolveLocale(preferences: readonly string[]): Locale {
  for (const preference of preferences) {
    try {
      const locale = new Intl.Locale(preference.replaceAll("_", "-"));
      const { language, region, script } = locale;
      if (language === "zh") {
        if (script) return script === "Hant" ? "zh-Hant" : "zh-Hans";
        return ["TW", "HK", "MO"].includes(region ?? "") ? "zh-Hant" : "zh-Hans";
      }
      if (language === "es") return region && region !== "ES" ? "es-419" : "es-ES";
      if (language === "pt") return region === "BR" ? "pt-BR" : "pt-PT";
      if (isLocale(language)) return language;
    } catch {
      // Continue to the next browser preference if a tag is malformed.
    }
  }
  return "en";
}
