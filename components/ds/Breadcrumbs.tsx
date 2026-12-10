import Link from "next/link"
import { clientEnv } from "@/lib/env"

export interface Crumb {
  label: string
  /** Visitor URL (e.g. href(locale, "about")); omit for the current page. */
  href?: string
}

interface BreadcrumbsProps {
  items: Crumb[]
  label: string
}

/** Breadcrumb trail plus its BreadcrumbList structured data. */
export function Breadcrumbs({ items, label }: Readonly<BreadcrumbsProps>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href && { item: `${clientEnv.CLIENT_URL}${item.href}` }),
    })),
  }

  return (
    <nav aria-label={label}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-ink">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden="true" className="text-line">
                /
              </span>
            )}
            {item.href ? (
              <Link href={item.href} className="text-indigo-700 underline-offset-4 hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
