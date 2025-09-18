import languageConfig from '@/config/languages.json'

export interface LocaleConfig {
  code: string
  name: string
  nativeName: string
}

export interface LanguageConfig {
  defaultLocale: string
  supportedLocales: LocaleConfig[]
}

export const LANGUAGE_CONFIG: LanguageConfig = languageConfig

export const SUPPORTED_LOCALES = LANGUAGE_CONFIG.supportedLocales.map(locale => locale.code)

export const DEFAULT_LOCALE = LANGUAGE_CONFIG.defaultLocale

export const getLocaleConfig = (code: string): LocaleConfig | undefined => {
  return LANGUAGE_CONFIG.supportedLocales.find(locale => locale.code === code)
}

export const isValidLocale = (code: string): boolean => {
  return SUPPORTED_LOCALES.includes(code)
}
