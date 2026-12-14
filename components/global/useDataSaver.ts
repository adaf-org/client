"use client"

import { useSyncExternalStore } from "react"
import { DATA_SAVER_EVENT, isDataSaverOn } from "@/lib/data-saver"

function subscribe(onChange: () => void) {
  window.addEventListener(DATA_SAVER_EVENT, onChange)
  return () => window.removeEventListener(DATA_SAVER_EVENT, onChange)
}

/** Whether data-saver mode is on (always false on the server). See lib/data-saver.ts. */
export function useDataSaver(): boolean {
  return useSyncExternalStore(subscribe, isDataSaverOn, () => false)
}
