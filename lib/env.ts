/**
 * Client-side environment variables
 * These variables are available in the browser and must have NEXT_PUBLIC_ prefix
 */
interface ClientEnvConfig {
  STRAPI_PUBLIC_URL: string
  CLIENT_URL: string
  NODE_ENV: string
}

function validateClientEnvVar(name: string, value: string | undefined): string {
  if (!value) {
    console.error(`[CLIENT ENV] Missing required environment variable: ${name}`)
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

/**
 * Client-side environment variables (available in browser)
 * Use for: Client components, utils, browser-side operations
 */
export const clientEnv: ClientEnvConfig = {
  STRAPI_PUBLIC_URL: validateClientEnvVar("NEXT_PUBLIC_STRAPI_API_URL", process.env.NEXT_PUBLIC_STRAPI_API_URL),
  CLIENT_URL: validateClientEnvVar("NEXT_PUBLIC_CLIENT_URL", process.env.NEXT_PUBLIC_CLIENT_URL),
  NODE_ENV: process.env.NODE_ENV ?? "development",
}