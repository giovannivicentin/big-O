import { useLanguage } from "@/contexts/language-context";
import { translate, getTranslation, type Language } from "@/lib/i18n";

export function useTranslation() {
  const { language } = useLanguage();

  const t = (key: string, params?: Record<string, string | number>) => {
    return translate(language, key, params);
  };

  const tArray = (key: string): string[] | undefined => {
    const value = getTranslation(language, key);
    return Array.isArray(value) ? value : undefined;
  };

  return { t, tArray, language };
}
