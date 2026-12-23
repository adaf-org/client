import { cn } from "@/lib/utils"

/** "En cours" (filled) or "Terminé" (quiet): a project's status at a glance. */
export function StatusBadge({ status, label }: Readonly<{ status: "ongoing" | "completed"; label: string }>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        status === "ongoing" ? "bg-heart-ink text-white" : "bg-mist text-muted-ink ring-1 ring-line",
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", status === "ongoing" ? "bg-white" : "bg-muted-ink")} />
      {label}
    </span>
  )
}
