/**
 * Centralized API client with ISR support
 */

import { notFound } from "next/navigation"
import { reviseCmsCopy } from "./cms-copy"
import { env } from "./env.server"

/** The CMS answered with an error status (or could not be reached). */
export class CmsError extends Error {
  constructor(
    message: string,
    readonly status: number | null,
    readonly endpoint: string,
  ) {
    super(message)
    this.name = "CmsError"
  }
}

/** The CMS answered 404: the requested content does not exist. */
export class CmsNotFoundError extends CmsError {
  constructor(endpoint: string) {
    super(`CMS content not found: ${endpoint}`, 404, endpoint)
    this.name = "CmsNotFoundError"
  }
}

/**
 * Await CMS data for a page: a CMS 404 becomes the page's 404, every other
 * failure (CMS down, timeout, 5xx) is rethrown. Rethrowing matters: during
 * ISR revalidation Next.js then keeps serving the last good page instead of
 * caching a 404 over it, and a first render shows the error boundary.
 */
export async function orNotFound<T>(promise: Promise<T>): Promise<T> {
  try {
    return await promise
  } catch (error) {
    if (error instanceof CmsNotFoundError) notFound()
    throw error
  }
}

interface ApiOptions {
  /** Cache tags for on-demand revalidation */
  tags?: string[]
  /** Time-based revalidation in seconds */
  revalidate?: number
  /** Additional headers */
  headers?: Record<string, string>
  /** Request method */
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  /** Request body */
  body?: unknown
}

interface ApiResponse<T> {
  data: T
  status: number
  ok: boolean
}

/**
 * Centralized API client with ISR caching support
 */
class ApiClient {
  private baseURL: string
  private defaultHeaders: Record<string, string>

  constructor() {
    this.baseURL = env.STRAPI_API_URL
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      ...(env.STRAPI_API_TOKEN && {
        'Authorization': `Bearer ${env.STRAPI_API_TOKEN}`,
      }),
    }
  }

  /**
   * Generic API call with ISR support
   */
  private async call<T>(
    endpoint: string,
    options: ApiOptions = {}
  ): Promise<ApiResponse<T>> {
    const {
      tags,
      revalidate,
      headers = {},
      method = 'GET',
      body
    } = options

    const url = `${this.baseURL}${endpoint}`
    
    const fetchOptions: RequestInit = {
      method,
      headers: {
        ...this.defaultHeaders,
        ...headers,
      },
    }

    if (body) {
      fetchOptions.body = JSON.stringify(body)
    }

    if (tags || revalidate) {
      ;(fetchOptions as RequestInit & { next?: { tags?: string[]; revalidate?: number } }).next = {
        ...(tags && { tags }),
        ...(revalidate && { revalidate }),
      }
    }

    let response: Response
    try {
      response = await fetch(url, fetchOptions)
    } catch (error) {
      console.error(`[API Client] ${method} ${endpoint}: CMS unreachable`, error)
      throw new CmsError(`CMS unreachable: ${method} ${endpoint}`, null, endpoint)
    }

    if (response.status === 404) {
      console.warn(`[API Client] ${method} ${endpoint}: 404 not found`)
      throw new CmsNotFoundError(endpoint)
    }

    if (!response.ok) {
      console.error(`[API Client] ${method} ${endpoint}: ${response.status} ${response.statusText}`)
      throw new CmsError(
        `CMS error ${response.status} ${response.statusText}: ${method} ${endpoint}`,
        response.status,
        endpoint,
      )
    }

    const json = await response.json()
    // Reworked French in place of the CMS texts that read as translations (lib/cms-copy.ts).
    const data = method === 'GET' ? reviseCmsCopy(json) : json

    return {
      data,
      status: response.status,
      ok: response.ok,
    }
  }

  /**
   * GET request with ISR support
   */
  async get<T>(
    endpoint: string,
    options: Omit<ApiOptions, 'method' | 'body'> = {}
  ): Promise<T> {
    const response = await this.call<T>(endpoint, { ...options, method: 'GET' })
    return response.data
  }

  /**
   * POST request
   */
  async post<T, B = unknown>(
    endpoint: string,
    body?: B,
    options: Omit<ApiOptions, 'method' | 'body'> = {}
  ): Promise<T> {
    const response = await this.call<T>(endpoint, { 
      ...options, 
      method: 'POST', 
      body 
    })
    return response.data
  }

  /**
   * PUT request
   */
  async put<T, B = unknown>(
    endpoint: string,
    body?: B,
    options: Omit<ApiOptions, 'method' | 'body'> = {}
  ): Promise<T> {
    const response = await this.call<T>(endpoint, { 
      ...options, 
      method: 'PUT', 
      body 
    })
    return response.data
  }

  /**
   * PATCH request
   */
  async patch<T, B = unknown>(
    endpoint: string,
    body?: B,
    options: Omit<ApiOptions, 'method' | 'body'> = {}
  ): Promise<T> {
    const response = await this.call<T>(endpoint, { 
      ...options, 
      method: 'PATCH', 
      body 
    })
    return response.data
  }

  /**
   * DELETE request
   */
  async delete<T>(
    endpoint: string,
    options: Omit<ApiOptions, 'method' | 'body'> = {}
  ): Promise<T> {
    const response = await this.call<T>(endpoint, { 
      ...options, 
      method: 'DELETE' 
    })
    return response.data
  }
}

// Export singleton instance
export const apiClient = new ApiClient()

// Export convenience methods
export const api = {
  get: <T>(endpoint: string, options?: Omit<ApiOptions, 'method' | 'body'>) => 
    apiClient.get<T>(endpoint, options),
    
  post: <T, B = unknown>(endpoint: string, body?: B, options?: Omit<ApiOptions, 'method' | 'body'>) => 
    apiClient.post<T, B>(endpoint, body, options),
    
  put: <T, B = unknown>(endpoint: string, body?: B, options?: Omit<ApiOptions, 'method' | 'body'>) => 
    apiClient.put<T, B>(endpoint, body, options),
    
  patch: <T, B = unknown>(endpoint: string, body?: B, options?: Omit<ApiOptions, 'method' | 'body'>) => 
    apiClient.patch<T, B>(endpoint, body, options),
    
  delete: <T>(endpoint: string, options?: Omit<ApiOptions, 'method' | 'body'>) => 
    apiClient.delete<T>(endpoint, options),
}
