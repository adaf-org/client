/**
 * Centralized API client with ISR support
 * Combines the benefits of fetch (ISR) with axios-like reusability
 */

import { env } from "./env.server"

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

    try {
      const response = await fetch(url, fetchOptions)
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} - ${response.statusText}`)
      }

      const data = await response.json()
      
      return {
        data,
        status: response.status,
        ok: response.ok,
      }
    } catch (error) {
      console.error(`[API Client] ${method} ${endpoint}:`, error)
      throw error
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
