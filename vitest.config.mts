import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./", import.meta.url)),
    },
  },
  test: {
    include: ["tests/unit/**/*.test.ts"],
    environment: "node",
    // lib/env.ts and lib/env.server.ts throw at import when these are missing.
    env: {
      NEXT_PUBLIC_STRAPI_API_URL: "https://cms.example.test",
      NEXT_PUBLIC_CLIENT_URL: "https://www.example.test",
      STRAPI_API_URL: "https://cms.example.test",
    },
  },
})
