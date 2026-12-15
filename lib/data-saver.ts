/**
 * Data-saver mode (plan phase 8): for visitors on slow or metered connections.
 * When on, <html> carries `data-saver`, and the site:
 * - hides decorative photos marked `saver:hidden` (Tailwind variant in
 *   app/globals.css); being lazy-loaded, they are then never downloaded;
 * - stops the hero slideshow and the photo tiles, so no further photos load;
 * - drops animations, as for prefers-reduced-motion.
 *
 * It turns on by itself when the browser asks to save data (Save-Data,
 * "Lite mode") or the connection is 2G. There is no manual switch any more
 * (removed 15 Dec 2026): the head script clears the choice the old footer
 * switch kept in localStorage, so no visitor stays stuck in either mode.
 */

export const DATA_SAVER_ATTRIBUTE = "data-saver"
/** Where the removed footer switch kept its choice; cleared on every visit. */
export const DATA_SAVER_STORAGE_KEY = "adaf-data-saver"
export const DATA_SAVER_EVENT = "adaf:data-saver"

type Connection = { saveData?: boolean; effectiveType?: string }

/** On when the browser asks to save data or the connection is 2G. */
export function shouldSaveData(connection: Connection | undefined): boolean {
  if (!connection) return false
  return connection.saveData === true || connection.effectiveType === "2g" || connection.effectiveType === "slow-2g"
}

/** Inline <head> script: sets the attribute before the first paint. */
export const DATA_SAVER_SCRIPT = `(function(){try{localStorage.removeItem(${JSON.stringify(DATA_SAVER_STORAGE_KEY)})}catch(e){}try{var c=navigator.connection;if(!!c&&(c.saveData===true||c.effectiveType==="2g"||c.effectiveType==="slow-2g"))document.documentElement.setAttribute(${JSON.stringify(DATA_SAVER_ATTRIBUTE)},"")}catch(e){}})()`

export function isDataSaverOn(): boolean {
  return typeof document !== "undefined" && document.documentElement.hasAttribute(DATA_SAVER_ATTRIBUTE)
}

/** Motion off: the visitor asked for reduced motion, or data saver is on. */
export function prefersStill(): boolean {
  return isDataSaverOn() || window.matchMedia("(prefers-reduced-motion: reduce)").matches
}
