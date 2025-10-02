import { api } from "@/lib/api.client"
import { CACHE_TAGS, getCacheTags } from "@/lib/contants"
import {
  type Language,
  type GlobalData,
  type HomeData,
  type AboutData,
  type PartnersData,
  ApiEndpoints,
  SupportedLocales,
} from "@/types"

/**
 * Get available locales/languages
 */
export async function getAvailableLocales(): Promise<Language[]> {
  return await api.get<Language[]>(ApiEndpoints.LOCALES, {
    tags: [CACHE_TAGS.LOCALES],
    revalidate: 86400,
  })
}

/**
 * Get global data (header, footer, etc.) with ISR
 */
export async function getGlobalPageData(locale: string = SupportedLocales.EN): Promise<GlobalData> {
  const url = `${ApiEndpoints.CLIENT_GLOBAL}?locale=${locale}`
  return await api.get<GlobalData>(url, {
    tags: getCacheTags.globalData(locale),
    revalidate: 3600,
  })
}

/**
 * Get home page data with ISR and cache tags
 */
export async function getHomePageData(locale: string = SupportedLocales.EN): Promise<HomeData> {
  const url = `${ApiEndpoints.CLIENT_HOME}?locale=${locale}`
  return await api.get<HomeData>(url, {
    tags: getCacheTags.homePage(locale),
    revalidate: 3600,
  })
}

/**
 * Get about page data with ISR and cache tags
 */
export async function getAboutPageData(locale: string = SupportedLocales.EN): Promise<AboutData> {
  const url = `${ApiEndpoints.CLIENT_ABOUT}?locale=${locale}`
  return await api.get<AboutData>(url, {
    tags: getCacheTags.aboutPage(locale),
    revalidate: 3600,
  })
}

/**
 * Get partners page data with ISR and cache tags
 */
export async function getPartnersPageData(locale: string = SupportedLocales.EN): Promise<PartnersData> {
  const url = `${ApiEndpoints.CLIENT_PARTNER}?locale=${locale}`
  return await api.get<PartnersData>(url, {
    tags: getCacheTags.partnersPage(locale),
    revalidate: 7200,
  })
}
