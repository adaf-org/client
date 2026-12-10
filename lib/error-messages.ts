/**
 * Texts for the error and 404 pages. They live here, not in the dictionaries,
 * because these pages are Client Components and the dictionaries are
 * server-only (and may be the very thing that failed to load).
 */
export const ERROR_MESSAGES = {
  fr: {
    errorTitle: "Page momentanément indisponible",
    errorBody:
      "Nous n'avons pas pu charger cette page. Le problème est temporaire : réessayez dans quelques instants.",
    retry: "Réessayer",
    home: "Retour à l'accueil",
    notFoundTitle: "Page introuvable",
    notFoundBody: "La page que vous cherchez n'existe pas ou a été déplacée.",
    news: "Voir les actualités",
  },
  en: {
    errorTitle: "This page is temporarily unavailable",
    errorBody:
      "We couldn't load this page. The problem is temporary: please try again in a moment.",
    retry: "Try again",
    home: "Back to home",
    notFoundTitle: "Page not found",
    notFoundBody: "The page you're looking for doesn't exist or has been moved.",
    news: "Visit the news",
  },
} as const

export type ErrorMessages = (typeof ERROR_MESSAGES)[keyof typeof ERROR_MESSAGES]

export function getErrorMessages(locale: string): ErrorMessages {
  return locale === "fr" ? ERROR_MESSAGES.fr : ERROR_MESSAGES.en
}
