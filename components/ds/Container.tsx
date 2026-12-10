import type { ComponentPropsWithoutRef, ElementType } from "react"
import { cn } from "@/lib/utils"

type ContainerProps<T extends ElementType> = {
  as?: T
  /** "prose" keeps reading width (~70 characters) for long text. */
  width?: "page" | "prose"
} & ComponentPropsWithoutRef<T>

/** Horizontal page frame: max width and side padding shared by every section. */
export function Container<T extends ElementType = "div">({
  as,
  width = "page",
  className,
  ...rest
}: ContainerProps<T>) {
  const Component = as ?? "div"
  return (
    <Component
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        width === "page" ? "max-w-[var(--container)]" : "max-w-[44rem]",
        className,
      )}
      {...rest}
    />
  )
}
