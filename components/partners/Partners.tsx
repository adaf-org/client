import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CountUp } from "@/components/ds/CountUp"
import { PageHeader } from "@/components/ds/PageHeader"
import { Section } from "@/components/ds/Section"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { PARTNERS_PAGE_IDS } from "@/lib/contants"
import { figureSuffix } from "@/lib/home-content"
import { networkDetails } from "@/lib/partners-content"
import { projectBySlug } from "@/lib/projects"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { cn, isPlaceholderHref } from "@/lib/utils"
import type { PartnersData } from "@/types"

interface PartnersProps {
  partnersData: PartnersData
  dict: Dictionary
  locale: Locale
}

/** The CMS writes "MC2"; the network's name is MC² (as in its own description). */
function displayName(name: string): string {
  return name.replace(/\bMC2\b/, "MC²")
}

export function Partners({ partnersData, dict, locale }: Readonly<PartnersProps>) {
  const { hero, product, brand } = partnersData
  // The CMS pairs each network's name (tabs) with its card (products) by position.
  const networks = (product?.products ?? []).map((item, index) => ({ ...item, name: product.tabs[index]?.label ?? "" }))

  return (
    <>
      <PageHeader
        title={typeset(hero?.title) || dict.navigation.partners}
        intro={typeset(hero?.description)}
        image={hero?.image}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.partners }]}
      />

      {networks.length > 0 && (
        <Section id={PARTNERS_PAGE_IDS.PRODUCT} title={dict.partners.networks_title}>
          {/* One card per network: a field photo with the logo, then the essentials and a
              link to its project page (services and motto live there). Photo sides alternate. */}
          <ul className="space-y-10 md:space-y-14">
            {networks.map((network, index) => {
              const details = networkDetails(network.name)
              const project = details?.projectSlug ? projectBySlug(details.projectSlug) : undefined
              const cover = project?.photos[0]
              const flip = index % 2 === 1
              return (
                <li
                  key={network.name}
                  className="overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_16px_48px_-16px_rgb(109_13_20/0.2)] ring-1 ring-line md:grid md:grid-cols-12"
                >
                  <div
                    className={cn(
                      "relative aspect-[16/10] bg-mist md:col-span-5 md:aspect-auto md:min-h-[28rem]",
                      flip && "md:order-2",
                    )}
                  >
                    {cover && (
                      <Image
                        src={cover.src}
                        alt={cover.alt[locale]}
                        fill
                        sizes="(min-width: 768px) 40vw, 100vw"
                        className="object-cover"
                      />
                    )}
                    {network.logo?.url && (
                      <div
                        className={cn(
                          "flex items-center justify-center rounded-lg bg-white p-2.5 shadow-lg ring-1 ring-black/5",
                          cover ? "absolute bottom-5 left-5 size-24 md:size-28" : "absolute inset-0 m-auto size-40",
                        )}
                      >
                        <Image src={network.logo.url} alt="" width={112} height={112} className="size-full object-contain" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col p-7 sm:p-10 md:col-span-7 lg:p-12">
                    <h3 className="text-4xl leading-none tracking-[-0.01em] md:text-5xl">{displayName(network.name)}</h3>
                    {details && <p className="mt-3 text-lg font-semibold text-heart-ink">{details.fullName[locale]}</p>}
                    <p className="mt-6 text-lg leading-relaxed">{typeset(network.description)}</p>

                    {details && details.figures.length > 0 && (
                      <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-7">
                        {details.figures.map((figure) => (
                          <div key={figure.label.en} className="flex flex-col">
                            <dt className="order-2 mt-1.5 text-base text-muted-ink">{figure.label[locale]}</dt>
                            <dd className="order-1 text-3xl leading-none font-bold tracking-[-0.02em] text-heart-ink tabular-nums md:text-4xl">
                              <CountUp
                                value={figure.value}
                                locale={locale}
                                decimals={figure.decimals}
                                suffix={figureSuffix(figure, locale)}
                                still
                              />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <div className="mt-auto pt-9">
                      {details?.projectSlug ? (
                        <Button asChild>
                          <Link href={href(locale, "projects", details.projectSlug)}>
                            {dict.projects.view_project}
                            <ArrowRight aria-hidden="true" className="size-4" />
                          </Link>
                        </Button>
                      ) : (
                        network.cta_button &&
                        !isPlaceholderHref(network.cta_button.href) && (
                          <Button asChild variant="outline">
                            <LocalizedLink href={network.cta_button.href}>{network.cta_button.label}</LocalizedLink>
                          </Button>
                        )
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </Section>
      )}

      {brand?.brands?.length > 0 && (
        <Section
          id={PARTNERS_PAGE_IDS.BRAND}
          tone="mist"
          title={typeset(brand.title)}
          intro={typeset(brand.description)}
        >
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
            {brand.brands.map((partner) => (
              <li
                key={partner.name}
                className="flex flex-col items-center justify-between gap-3 bg-white px-3 py-6 text-center"
              >
                <div className="relative h-14 w-full max-w-[9rem]">
                  {partner.logo?.url && (
                    <Image src={partner.logo.url} alt="" fill sizes="144px" className="object-contain" />
                  )}
                </div>
                <p className="text-sm font-semibold text-ink">{partner.name}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}
