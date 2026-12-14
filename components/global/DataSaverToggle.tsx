"use client"

import { setDataSaver } from "@/lib/data-saver"
import { cn } from "@/lib/utils"
import { useDataSaver } from "./useDataSaver"

/** Footer switch for data-saver mode (lib/data-saver.ts). */
export function DataSaverToggle({ label, hint }: Readonly<{ label: string; hint: string }>) {
  const on = useDataSaver()

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-describedby="data-saver-hint"
      onClick={() => setDataSaver(!on)}
      className="group inline-flex min-h-11 items-center gap-3 text-left"
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex h-6 w-10 shrink-0 rounded-full border border-white/40 transition-colors",
          on ? "bg-white" : "bg-white/10",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-[18px] rounded-full transition-[left]",
            on ? "left-[18px] bg-brand-deep" : "left-0.5 bg-white",
          )}
        />
      </span>
      <span>
        <span className="text-white group-hover:underline">{label}</span>
        <span id="data-saver-hint" className="block text-xs">
          {hint}
        </span>
      </span>
    </button>
  )
}
