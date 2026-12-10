import localFont from "next/font/local"

/**
 * Atkinson Hyperlegible Next (SIL OFL, app/fonts/), designed for maximum
 * legibility. Self-hosted Latin subset (covers French): 34 KB upright,
 * preloaded; 38 KB italic, loaded only when a page uses italics.
 */
export const atkinson = localFont({
  src: "../app/fonts/AtkinsonHyperlegibleNext-Variable.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-atkinson",
})

export const atkinsonItalic = localFont({
  src: "../app/fonts/AtkinsonHyperlegibleNext-Variable-Italic.woff2",
  weight: "200 800",
  style: "italic",
  display: "swap",
  preload: false,
  variable: "--font-atkinson-italic",
})
