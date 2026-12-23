"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import { StatusBadge } from "./StatusBadge"

export interface CatalogueItem {
  slug: string
  href: string
  name: string
  fullName?: string
  summary: string
  domain: string
  status?: "ongoing" | "completed"
  statusLabel?: string
  /** "Depuis 1998", "1992 – 2019"…: the period, when known. */
  when?: string
  area: string
  partners: string[]
  image: { src: string; focus?: string }
}

export interface CatalogueLabels {
  filter_label: string
  filter_domain: string
  filter_status: string
  filter_all: string
  showing: string
  no_match: string
  clear: string
  area: string
  status: string
  period: string
  partners: string
  view_project: string
  ongoing: string
  completed: string
}

/**
 * The project catalogue: one record per project (picture, name, summary and
 * a fact column), filterable by field and status. Without JavaScript every
 * project is listed and the filters do nothing.
 */
export function ProjectCatalogue({ items, labels }: Readonly<{ items: CatalogueItem[]; labels: CatalogueLabels }>) {
  const [domain, setDomain] = useState("")
  const [status, setStatus] = useState("")

  const domains = useMemo(() => [...new Set(items.map((item) => item.domain))], [items])
  const statuses = useMemo(
    () => (["ongoing", "completed"] as const).filter((value) => items.some((item) => item.status === value)),
    [items],
  )
  const shown = items.filter((item) => (!domain || item.domain === domain) && (!status || item.status === status))
  const filtered = Boolean(domain || status)

  const count = (predicate: (item: CatalogueItem) => boolean) => items.filter(predicate).length

  return (
    <div>
      <div role="group" aria-label={labels.filter_label} className="flex flex-col gap-5 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-5 md:flex-row md:gap-10">
          <FilterGroup
            label={labels.filter_domain}
            all={labels.filter_all}
            allCount={items.length}
            options={domains.map((value) => ({ value, label: value, count: count((item) => item.domain === value) }))}
            value={domain}
            onChange={setDomain}
          />
          {statuses.length > 1 && (
            <FilterGroup
              label={labels.filter_status}
              all={labels.filter_all}
              options={statuses.map((value) => ({ value, label: labels[value] }))}
              value={status}
              onChange={setStatus}
            />
          )}
        </div>
        <div className="flex items-center gap-5">
          <p role="status" className="text-sm text-muted-ink">
            {labels.showing.replace("{count}", String(shown.length)).replace("{total}", String(items.length))}
          </p>
          {filtered && (
            <button
              type="button"
              onClick={() => {
                setDomain("")
                setStatus("")
              }}
              className="text-sm font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"
            >
              {labels.clear}
            </button>
          )}
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="py-16 text-lg text-muted-ink">{labels.no_match}</p>
      ) : (
        <ul>
          {shown.map((item) => (
            <li key={item.slug} className="border-b border-line">
              <ProjectRecord item={item} labels={labels} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function FilterGroup({
  label,
  all,
  allCount,
  options,
  value,
  onChange,
}: Readonly<{
  label: string
  all: string
  /** Number of projects shown by "all"; each option can carry its own. */
  allCount?: number
  options: { value: string; label: string; count?: number }[]
  value: string
  onChange: (value: string) => void
}>) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold">{label}</p>
      <ul className="flex flex-wrap gap-2">
        {[{ value: "", label: all, count: allCount }, ...options].map((option) => {
          const pressed = option.value === value
          return (
            <li key={option.value || "all"}>
              <button
                type="button"
                aria-pressed={pressed}
                onClick={() => onChange(option.value)}
                className={cn(
                  "min-h-10 rounded-full px-4 text-sm font-semibold ring-1 transition-colors motion-reduce:transition-none",
                  pressed ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-line hover:ring-ink",
                )}
              >
                {option.label}
                {option.count !== undefined && (
                  <>
                    {" "}
                    <span className={cn("ml-0.5 tabular-nums", pressed ? "text-white/70" : "text-muted-ink")}>{option.count}</span>
                  </>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** One project: picture, then name and summary, then its facts in a column. */
function ProjectRecord({ item, labels }: Readonly<{ item: CatalogueItem; labels: CatalogueLabels }>) {
  return (
    <article className="group relative grid gap-6 py-10 md:grid-cols-12 md:gap-8 lg:py-12">
      <div className="relative aspect-[3/2] overflow-hidden rounded-md bg-mist saver:hidden md:col-span-4 md:aspect-[4/3]">
        <Image
          src={item.image.src}
          alt=""
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          style={{ objectPosition: item.image.focus }}
        />
      </div>

      <div className="md:col-span-8 lg:col-span-5">
        <p className="flex flex-wrap items-center gap-3 text-sm">
          <span className="font-semibold text-heart-ink">{item.domain}</span>
          {item.status && item.statusLabel && <StatusBadge status={item.status} label={item.statusLabel} />}
        </p>
        <h2 className="mt-3 text-3xl leading-tight md:text-4xl">
          <Link href={item.href} className="text-ink no-underline after:absolute after:inset-0 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
            {item.name}
          </Link>
        </h2>
        {item.fullName && <p className="mt-2 text-lg text-muted-ink">{item.fullName}</p>}
        <p className="mt-4 text-lg">{item.summary}</p>
        <span aria-hidden="true" className="mt-5 inline-block font-semibold text-heart-ink underline underline-offset-4 group-hover:text-brand">
          {labels.view_project}
        </span>
      </div>

      <dl className="grid content-start gap-4 text-sm md:col-span-8 md:col-start-5 md:grid-cols-3 lg:col-span-3 lg:col-start-auto lg:grid-cols-1 lg:border-l lg:border-line lg:pl-8">
        <Fact term={labels.area} value={item.area} />
        {item.when && <Fact term={labels.period} value={item.when} />}
        {item.partners.length > 0 && <Fact term={labels.partners} value={item.partners.join(", ")} />}
      </dl>
    </article>
  )
}

function Fact({ term, value }: Readonly<{ term: string; value: string }>) {
  return (
    <div>
      <dt className="font-semibold text-ink">{term}</dt>
      <dd className="mt-0.5 text-muted-ink">{value}</dd>
    </div>
  )
}
