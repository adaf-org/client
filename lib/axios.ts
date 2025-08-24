import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse, type AxiosError } from "axios"
import { env } from "./env"

function messageFromData(data: unknown): string | undefined {
  if (typeof data === "string") return data
  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>
    if (typeof record.message === "string") return record.message
    const inner = record.error
    if (inner && typeof inner === "object" && typeof (inner as Record<string, unknown>).message === "string") {
      return (inner as Record<string, unknown>).message as string
    }
  }
  return undefined
}

function extractAxiosErrorInfo(error: unknown): {
  status: number | string
  message: string
  method: string
  url: string
} {
  let status: number | string = "Unknown"
  let message = "An error occurred"
  let method = "?"
  let url = "?"

  if (axios.isAxiosError(error)) {
    const e = error as AxiosError<unknown>
    status = e.response?.status ?? status
    method = e.config?.method?.toUpperCase?.() ?? method
    url = e.config?.url ?? url

    message = messageFromData(e.response?.data) ?? e.message ?? message
  } else if (error instanceof Error) {
    message = error.message
  }

  return { status, message, method, url }
}

const client: AxiosInstance = axios.create({
  baseURL: env.STRAPI_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    ...(env.STRAPI_API_TOKEN && {
      Authorization: `Bearer ${env.STRAPI_API_TOKEN}`,
    }),
  },
})

client.interceptors.request.use(
  (config) => {
    if (env.NODE_ENV === 'development') {
      console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`)
    }
    return config
  },
  (error: unknown) => {
    const err = error instanceof Error ? error : new Error(String(error))
    return Promise.reject(err)
  },
)

client.interceptors.response.use(
  (response: AxiosResponse) => {
    if (env.NODE_ENV === 'development') {
      console.log(`[API] ✓ ${response.config.method?.toUpperCase()} ${response.config.url} - ${response.status}`)
    }
    return response
  },
  (error: unknown) => {
    if (env.NODE_ENV === 'development') {
      const { status, message, method, url } = extractAxiosErrorInfo(error)
      console.warn(`[API] ${method} ${url} - ${status}: ${message}`)
    }
    return Promise.reject(error instanceof Error ? error : new Error(String(error)))
  },
)

export async function apiGet<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
  const response: AxiosResponse<T> = await client.get(url, config)
  return response.data
}

export async function apiPost<T, B = unknown>(url: string, data?: B, config?: AxiosRequestConfig): Promise<T> {
  const response: AxiosResponse<T> = await client.post(url, data, config)
  return response.data
}

export async function apiPut<T, B = unknown>(url: string, data?: B, config?: AxiosRequestConfig): Promise<T> {
  const response: AxiosResponse<T> = await client.put(url, data, config)
  return response.data
}

export async function apiPatch<T, B = unknown>(url: string, data?: B, config?: AxiosRequestConfig): Promise<T> {
  const response: AxiosResponse<T> = await client.patch(url, data, config)
  return response.data
}

export async function apiDelete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
  const response: AxiosResponse<T> = await client.delete(url, config)
  return response.data
}

export const apiClient: AxiosInstance = client

export const apiCall = {
  get: <T>(url: string, config?: AxiosRequestConfig) => apiGet<T>(url, config),
  post: <T, B = unknown>(url: string, data?: B, config?: AxiosRequestConfig) => apiPost<T, B>(url, data, config),
  put: <T, B = unknown>(url: string, data?: B, config?: AxiosRequestConfig) => apiPut<T, B>(url, data, config),
  patch: <T, B = unknown>(url: string, data?: B, config?: AxiosRequestConfig) => apiPatch<T, B>(url, data, config),
  delete: <T>(url: string, config?: AxiosRequestConfig) => apiDelete<T>(url, config),
}
