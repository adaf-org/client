/**
 * Server-side only environment variables
 * These variables are NOT available in the browser
 * Only import this file in server-side code (actions, API routes, server components)
 */

import { existsSync } from 'fs'

interface ServerEnvConfig {
    STRAPI_API_URL: string
    NODE_ENV: string
    STRAPI_API_TOKEN?: string
    WEBHOOK_SECRET?: string
}

function validateEnvVar(name: string, value: string | undefined): string {
  if (!value) {
    console.error(`[SERVER ENV] Missing required environment variable: ${name}`)
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

function getOptionalEnvVar(name: string, value: string | undefined): string | undefined {
  if (!value) {
    console.warn(`[SERVER ENV] Optional environment variable not set: ${name}`)
    return undefined
  }
  return value
}

/**
 * Detect if running in Docker/Dokploy environment
 */
function isDockerEnvironment(): boolean {
  try {
    return existsSync('/.dockerenv')
  } catch {
    return false
  }
}

/**
 * Get the appropriate Strapi URL based on context (build vs runtime)
 * - During build: Uses public URL (accessible from build container)
 * - At runtime in Docker/Dokploy: Uses internal URL (docker network, faster & secure)
 * - In development/other: Uses configured URL
 */
function getStrapiUrl(): string {
  const publicUrl = process.env.STRAPI_API_URL
  const internalUrl = process.env.STRAPI_API_URL_INTERNAL

  if (!publicUrl) {
    throw new Error('Missing required environment variable: STRAPI_API_URL')
  }

  // In production Docker/Dokploy environment at runtime
  if (process.env.NODE_ENV === 'production' && isDockerEnvironment() && internalUrl) {
    console.log('[SERVER ENV] Using internal Strapi URL for Docker runtime')
    return internalUrl
  }

  // For build or development, use public URL
  return publicUrl
}

/**
 * Server-side environment variables (NOT available in browser)
 * Use for: ISR data fetching, API routes, webhooks, server components
 */
export const env: ServerEnvConfig = {
  STRAPI_API_URL: getStrapiUrl(),
  NODE_ENV: process.env.NODE_ENV ?? "development",
  STRAPI_API_TOKEN: getOptionalEnvVar("STRAPI_API_TOKEN", process.env.STRAPI_API_TOKEN),
  WEBHOOK_SECRET: getOptionalEnvVar("WEBHOOK_SECRET", process.env.WEBHOOK_SECRET)
}
