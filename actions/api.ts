import { apiCall } from "@/lib/axios"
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
  return await apiCall.get<Language[]>(ApiEndpoints.LOCALES)
}

/**
 * Get global data (header, footer, etc.)
 */
export async function getGlobalPageData(locale: string = SupportedLocales.EN): Promise<GlobalData> {
  const url = `${ApiEndpoints.CLIENT_GLOBAL}?locale=${locale}`
  return await apiCall.get<GlobalData>(url)
}

/**
 * Get home page data
 */
export async function getHomePageData(locale: string = SupportedLocales.EN): Promise<HomeData> {
  const url = `${ApiEndpoints.CLIENT_HOME}?locale=${locale}`
  return await apiCall.get<HomeData>(url)
}

/**
 * Get about page data
 */
export async function getAboutPageData(locale: string = SupportedLocales.EN): Promise<AboutData> {
  const url = `${ApiEndpoints.CLIENT_ABOUT}?locale=${locale}`
  return await apiCall.get<AboutData>(url)
}

/**
 * Get partners page data
 */
export async function getPartnersPageData(locale: string = SupportedLocales.EN): Promise<PartnersData> {
  const url = `${ApiEndpoints.CLIENT_PARTNER}?locale=${locale}`
  return await apiCall.get<PartnersData>(url)
}
