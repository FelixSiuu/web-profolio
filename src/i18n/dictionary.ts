import { en, type Dictionary } from './en'
import { resolveLocale, type Locale } from './locale'
import { zhCN } from './zh-CN'
import { zhHK } from './zh-HK'

const dictionaries: Record<Locale, Dictionary> = {
  en,
  'zh-HK': zhHK,
  'zh-CN': zhCN
}

export function getDictionary(locale?: Locale | null): Dictionary {
  return dictionaries[resolveLocale(locale)]
}
