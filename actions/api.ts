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

export class ApiService {
  /**
   * Get available locales/languages
   */
  static async getLocales(): Promise<Language[]> {
    try {
      return await apiCall.get<Language[]>(ApiEndpoints.LOCALES)
    } catch (error) {
      console.error("Failed to fetch locales:", error)
      throw new Error("Unable to fetch available languages")
    }
  }

  /**
   * Get global data (header, footer, etc.)
   */
  static async getGlobalData(locale: string = SupportedLocales.EN): Promise<GlobalData> {
    try {
      const url = `${ApiEndpoints.CLIENT_GLOBAL}?locale=${locale}`
      return await apiCall.get<GlobalData>(url)
    } catch (error) {
      console.error(`Failed to fetch global data for locale ${locale}:`, error)
      throw new Error(`Unable to fetch global data for ${locale}`)
    }
  }

  /**
   * Get home page data
   */
  static async getHomeData(locale: string = SupportedLocales.EN): Promise<HomeData> {
    try {
      const url = `${ApiEndpoints.CLIENT_HOME}?locale=${locale}`
      return await apiCall.get<HomeData>(url)
    } catch (error) {
      console.error(`Failed to fetch home data for locale ${locale}:`, error)
      throw new Error(`Unable to fetch home page data for ${locale}`)
    }
  }

  /**
   * Get about page data
   */
  static async getAboutData(locale: string = SupportedLocales.EN): Promise<AboutData> {
    try {
      const url = `${ApiEndpoints.CLIENT_ABOUT}?locale=${locale}`
      return await apiCall.get<AboutData>(url)
    } catch (error) {
      console.error(`Failed to fetch about data for locale ${locale}:`, error)
      throw new Error(`Unable to fetch about page data for ${locale}`)
    }
  }

  /**
   * Get partners page data
   */
  static async getPartnersData(locale: string = SupportedLocales.EN): Promise<PartnersData> {
    try {
      const url = `${ApiEndpoints.CLIENT_PARTNER}?locale=${locale}`
      return await apiCall.get<PartnersData>(url)
    } catch (error) {
      console.error(`Failed to fetch partners data for locale ${locale}:`, error)
      throw new Error(`Unable to fetch partners page data for ${locale}`)
    }
  }
}
