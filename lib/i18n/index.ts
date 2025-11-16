import ptBR from "./translations/pt-BR.json";
import en from "./translations/en.json";

export type Language = "pt-BR" | "en";

export const languages: Language[] = ["pt-BR", "en"];

export const defaultLanguage: Language = "pt-BR";

export const translations = {
  "pt-BR": ptBR,
  en: en,
} as const;

export type TranslationKey = string;

export function getTranslation(
  lang: Language,
  key: string
): string | string[] | undefined {
  const keys = key.split(".");
  let value: any = translations[lang];

  for (const k of keys) {
    if (value && typeof value === "object" && k in value) {
      value = value[k as keyof typeof value];
    } else {
      return undefined; // Return undefined if translation not found
    }
  }

  if (typeof value === "string" || Array.isArray(value)) {
    return value;
  }

  return undefined;
}

export function translate(
  lang: Language,
  key: string,
  params?: Record<string, string | number>
): string {
  const translation = getTranslation(lang, key);

  if (typeof translation !== "string") {
    return key; // Return key if translation is not a string
  }

  let result = translation;

  if (params) {
    Object.entries(params).forEach(([paramKey, paramValue]) => {
      result = result.replace(
        new RegExp(`\\{${paramKey}\\}`, "g"),
        String(paramValue)
      );
    });
  }

  return result;
}
