import 'server-only'
import { SUPPORTED_LOCALES, DEFAULT_LOCALE, isValidLocale } from '@/lib/language-config'

const dictionaries = SUPPORTED_LOCALES.reduce((acc, locale) => {
  acc[locale] = () => import(`../dictionaries/${locale}.json`).then((module) => module.default)
  return acc
}, {} as Record<string, () => Promise<Dictionary>>)

export type Locale = typeof SUPPORTED_LOCALES[number]

export const mapToLocale = (locale: string): Locale => {
  return isValidLocale(locale) ? locale as Locale : DEFAULT_LOCALE as Locale
}

export const getDictionary = async (locale: Locale) => {
  if (!dictionaries[locale]) {
    return dictionaries[DEFAULT_LOCALE]()
  }
  return dictionaries[locale]()
}

export type Dictionary = {
  footer: {
    contact_us: string
    quick_links: string
    follow_us: string
    newsletter: {
      title: string
      description: string
      placeholder: string
      button: string
    }
    copyright: string
  }
  navigation: {
    home: string
    about: string
    services: string
    blog: string
    contact: string
  }
  common: {
    read_more: string
    learn_more: string
    get_started: string
    contact_us: string
    loading: string
    error: string
    try_again: string
    back: string
    author: string
    share_post: string
    share_post_link: string
    share_post_copied: string
    powering_best_impact: string
    team: string
  }
  blog: {
    read_article: string
    published_on: string
    by_author: string
    categories: string
    tags: string
    share: string
    related_posts: string
  }
}
