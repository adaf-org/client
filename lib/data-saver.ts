/**
 * Data-saver mode (plan phase 8): for visitors on slow or metered connections.
 * When on, <html> carries `data-saver`, and the site:
 * - hides decorative photos marked `saver:hidden` (Tailwind variant in
 *   app/globals.css); being lazy-loaded, they are then never downloaded;
 * - stops the hero slideshow and the photo tiles, so no further photos load;
 * - drops animations, as for prefers-reduced-motion.
 *
 * It turns on by itself when the browser asks to save data (Save-Data,
 * "Lite mode") or the connection is 2G. A visitor's own choice, made with the
 * footer switch, wins and is kept in localStorage: the site sets no cookies.
 */

export const DATA_SAVER_ATTRIBUTE = "data-saver"
export const DATA_SAVER_STORAGE_KEY = "adaf-data-saver"
export const DATA_SAVER_EVENT = "adaf:data-saver"

type Connection = { saveData?: boolean; effectiveType?: string }

/** The visitor's stored choice first, then what the browser reports. */
export function shouldSaveData(stored: string | null, connection: Connection | undefined): boolean {
  if (stored === "on") return true
  if (stored === "off") return false
  if (!connection) return false
  return connection.saveData === true || connection.effectiveType === "2g" || connection.effectiveType === "slow-2g"
}

/** Inline <head> script: sets the attribute before the first paint. */
export const DATA_SAVER_SCRIPT = `(function(){try{var s=localStorage.getItem(${JSON.stringify(DATA_SAVER_STORAGE_KEY)});var c=navigator.connection;var on=s==="on"||(s!=="off"&&!!c&&(c.saveData===true||c.effectiveType==="2g"||c.effectiveType==="slow-2g"));if(on)document.documentElement.setAttribute(${JSON.stringify(DATA_SAVER_ATTRIBUTE)},"")}catch(e){}})()`

export function isDataSaverOn(): boolean {
  return typeof document !== "undefined" && document.documentElement.hasAttribute(DATA_SAVER_ATTRIBUTE)
}

/** Motion off: the visitor asked for reduced motion, or data saver is on. */
export function prefersStill(): boolean {
  return isDataSaverOn() || window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function setDataSaver(on: boolean): void {
  document.documentElement.toggleAttribute(DATA_SAVER_ATTRIBUTE, on)
  try {
    localStorage.setItem(DATA_SAVER_STORAGE_KEY, on ? "on" : "off")
  } catch {
    // Private mode or storage blocked: the choice lasts for this page only.
  }
  window.dispatchEvent(new Event(DATA_SAVER_EVENT))
}
