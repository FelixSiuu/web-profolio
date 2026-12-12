export const locales = ['en', 'zh-HK', 'zh-CN'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export function resolveLocale(locale?: Locale | null): Locale {
  return locale ?? defaultLocale
}
