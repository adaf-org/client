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
 * Hosts that redirect to another host in production.
 * Canonical, hreflang, Open Graph, sitemap and robots URLs must use the
 * final host, or search engines see links that redirect.
 * The apex domain is redirected to www by Vercel.
 */
const REDIRECTED_HOSTS: Record<string, string> = {
  "adaf-cm.com": "www.adaf-cm.com",
}

/**
 * Returns the public site URL on its canonical host, without a trailing slash.
 * Fallback for when NEXT_PUBLIC_CLIENT_URL is set to a host that redirects.
 */
export function toCanonicalSiteUrl(value: string): string {
  const url = new URL(value)
  const target = REDIRECTED_HOSTS[url.hostname]
  if (target) url.hostname = target
  return url.origin + url.pathname.replace(/\/+$/, "")
}

/**
 * Client-side environment variables (available in browser)
 * Use for: Client components, utils, browser-side operations
 */
export const clientEnv: ClientEnvConfig = {
  STRAPI_PUBLIC_URL: validateClientEnvVar("NEXT_PUBLIC_STRAPI_API_URL", process.env.NEXT_PUBLIC_STRAPI_API_URL),
  CLIENT_URL: toCanonicalSiteUrl(
    validateClientEnvVar("NEXT_PUBLIC_CLIENT_URL", process.env.NEXT_PUBLIC_CLIENT_URL)
  ),
  NODE_ENV: process.env.NODE_ENV ?? "development",
}