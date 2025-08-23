interface EnvConfig {
    STRAPI_API_URL: string
    NODE_ENV: string
    STRAPI_API_TOKEN?: string
    CLIENT_URL?:string
}
  
  function validateEnvVar(name: string, value: string | undefined): string {
    if (!value) {
      console.error(`[ENV] Missing required environment variable: ${name}`)
      throw new Error(`Missing required environment variable: ${name}`)
    }
    console.log(`[ENV] ✓ ${name} is configured`)
    return value
  }
  
  function getOptionalEnvVar(name: string, value: string | undefined): string | undefined {
    if (!value) {
      console.warn(`[ENV] Optional environment variable not set: ${name}`)
      return undefined
    }
    console.log(`[ENV] ✓ ${name} is configured`)
    return value
  }
  
  export const env: EnvConfig = {
    STRAPI_API_URL: validateEnvVar("NEXT_PUBLIC_STRAPI_API_URL", process.env.NEXT_PUBLIC_STRAPI_API_URL),
    NODE_ENV: process.env.NODE_ENV ?? "development",
    STRAPI_API_TOKEN: getOptionalEnvVar("STRAPI_API_TOKEN", process.env.STRAPI_API_TOKEN),
    CLIENT_URL: getOptionalEnvVar("CLIENT_URL", process.env.CLIENT_URL)
  }
  