"use client" // Error boundaries must be Client Components

import { useEffect } from "react"
import { ERROR_MESSAGES } from "@/lib/error-messages"

/**
 * Shown when the root layout itself fails (for example the CMS is down while
 * loading the header and footer). It replaces the whole document and gets no
 * global styles, so it is bilingual and styled inline.
 */
export default function GlobalError({
  error,
  retry,
}: Readonly<{
  error: unknown
  retry: () => void
}>) {
  useEffect(() => {
    console.error(error)
  }, [error])

  const { fr, en } = ERROR_MESSAGES

  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#fafafa",
          color: "#171717",
          textAlign: "center",
          padding: "1rem",
        }}
      >
        <title>ADAF</title>
        <main style={{ maxWidth: "32rem" }}>
          <h1 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{fr.errorTitle}</h1>
          <p style={{ color: "#525252", marginBottom: "1.5rem" }}>{fr.errorBody}</p>
          <p lang="en" style={{ color: "#525252", marginBottom: "2rem" }}>
            <strong>{en.errorTitle}.</strong> {en.errorBody}
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              padding: "0.75rem 1.5rem",
              border: "none",
              background: "#171717",
              color: "#fff",
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            {fr.retry} / {en.retry}
          </button>
        </main>
      </body>
    </html>
  )
}
