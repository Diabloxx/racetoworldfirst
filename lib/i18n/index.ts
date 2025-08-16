export type Locale = 'en' | 'no'

const dictionaries: Record<Locale, () => Promise<any>> = {
  en: () => import('./locales/en.json').then(m => m.default),
  no: () => import('./locales/no.json').then(m => m.default)
}

export async function getDictionary(locale: Locale) {
  return (dictionaries[locale] ?? dictionaries.en)()
}
