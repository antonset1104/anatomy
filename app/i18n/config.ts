/** Script group decides which font pair loads. Keeping this separate from the
 *  locale list means adding a Latin-script locale costs no extra font weight. */
export type ScriptGroup = "latin" | "cyrillic" | "devanagari" | "arabic" | "sc" | "jp" | "kr";

export type LocaleConfig = {
  code: string;
  /** Endonym — what speakers call the language, shown in the switcher. */
  nativeName: string;
  englishName: string;
  country: string;
  dir: "ltr" | "rtl";
  script: ScriptGroup;
  /** BCP-47 tag for Intl formatting and og:locale. */
  intl: string;
  /** BCP-47 tag for the document language and structured data. */
  htmlLang: string;
  /** Search-engine language target; URL locale codes remain stable. */
  hreflang: string;
  /** Whether this is one of the six official UN languages. */
  isUNOfficialLanguage?: true;
};

export const locales: LocaleConfig[] = [
  { code: "en", nativeName: "English",  englishName: "English",    country: "United States", dir: "ltr", script: "latin",      intl: "en_US", htmlLang: "en", hreflang: "en", isUNOfficialLanguage: true },
  { code: "es", nativeName: "Español",  englishName: "Spanish",    country: "Spain",         dir: "ltr", script: "latin",      intl: "es_ES", htmlLang: "es-ES", hreflang: "es", isUNOfficialLanguage: true },
  { code: "hi", nativeName: "हिन्दी",     englishName: "Hindi",      country: "India",         dir: "ltr", script: "devanagari", intl: "hi_IN", htmlLang: "hi-IN", hreflang: "hi" },
  { code: "zh", nativeName: "中文",      englishName: "Chinese",    country: "China",         dir: "ltr", script: "sc",         intl: "zh_CN", htmlLang: "zh-Hans-CN", hreflang: "zh-Hans", isUNOfficialLanguage: true },
  { code: "ar", nativeName: "العربية",    englishName: "Arabic",     country: "Egypt",         dir: "rtl", script: "arabic",     intl: "ar_EG", htmlLang: "ar-EG", hreflang: "ar", isUNOfficialLanguage: true },
  { code: "pt", nativeName: "Português", englishName: "Portuguese", country: "Brazil",        dir: "ltr", script: "latin",      intl: "pt_BR", htmlLang: "pt-BR", hreflang: "pt-BR" },
  { code: "fr", nativeName: "Français", englishName: "French",     country: "France",        dir: "ltr", script: "latin",      intl: "fr_FR", htmlLang: "fr-FR", hreflang: "fr", isUNOfficialLanguage: true },
  { code: "de", nativeName: "Deutsch",  englishName: "German",     country: "Germany",       dir: "ltr", script: "latin",      intl: "de_DE", htmlLang: "de-DE", hreflang: "de" },
  { code: "ja", nativeName: "日本語",     englishName: "Japanese",   country: "Japan",         dir: "ltr", script: "jp",         intl: "ja_JP", htmlLang: "ja-JP", hreflang: "ja" },
  { code: "ru", nativeName: "Русский",  englishName: "Russian",    country: "Russia",        dir: "ltr", script: "cyrillic",   intl: "ru_RU", htmlLang: "ru-RU", hreflang: "ru", isUNOfficialLanguage: true },
  { code: "id", nativeName: "Indonesia", englishName: "Indonesian", country: "Indonesia",    dir: "ltr", script: "latin",      intl: "id_ID", htmlLang: "id-ID", hreflang: "id" },
  { code: "ko", nativeName: "한국어",     englishName: "Korean",     country: "South Korea",   dir: "ltr", script: "kr",         intl: "ko_KR", htmlLang: "ko-KR", hreflang: "ko" },
];

export const defaultLocale = "en";
export const localeCodes = locales.map((locale) => locale.code);

export function getLocale(code: string): LocaleConfig {
  return locales.find((locale) => locale.code === code) ?? locales[0];
}

export function isLocale(code: string): boolean {
  return localeCodes.includes(code);
}

export function localizedPathname(pathname: string, targetLocale: string): string {
  if (!isLocale(targetLocale)) return pathname;
  const segments = pathname.split("/");
  if (segments[1] && isLocale(segments[1])) segments[1] = targetLocale;
  else segments.splice(1, 0, targetLocale);
  return segments.join("/") || `/${targetLocale}`;
}
