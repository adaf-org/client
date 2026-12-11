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
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { isPlaceholderHref } from "@/lib/utils"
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
          <ul className="space-y-16 md:space-y-20">
            {networks.map((network) => {
              const details = networkDetails(network.name)
              return (
                <li
                  key={network.name}
                  className="grid gap-8 border-t-[3px] border-heart pt-10 md:grid-cols-12 md:gap-12"
                >
                  <div className="md:col-span-4">
                    {network.logo?.url && (
                      <div className="flex size-36 items-center justify-center rounded-lg bg-white p-5 ring-1 ring-line md:size-44">
                        <Image
                          src={network.logo.url}
                          alt=""
                          width={176}
                          height={176}
                          className="size-full object-contain"
                        />
                      </div>
                    )}
                    <h3 className="mt-6 text-3xl md:text-4xl">{displayName(network.name)}</h3>
                    {details && <p className="mt-2 text-lg text-muted-ink">{details.fullName[locale]}</p>}
                  </div>

                  <div className="md:col-span-8">
                    <p className="text-lg md:text-xl md:leading-relaxed">{typeset(network.description)}</p>

                    {details && details.figures.length > 0 && (
                      <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-line py-8 lg:grid-cols-4">
                        {details.figures.map((figure) => (
                          <div key={figure.label.en} className="flex flex-col">
                            <dt className="order-2 mt-2 text-base text-muted-ink">{figure.label[locale]}</dt>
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

                    {details?.financialServices && details.nonFinancialServices && (
                      <div className="mt-8 grid gap-8 sm:grid-cols-2">
                        {[
                          { title: dict.partners.financial_services, items: details.financialServices[locale] },
                          { title: dict.partners.non_financial_services, items: details.nonFinancialServices[locale] },
                        ].map((group) => (
                          <div key={group.title}>
                            <h4 className="text-lg">{group.title}</h4>
                            <ul className="mt-3 space-y-2">
                              {group.items.map((item) => (
                                <li key={item} className="flex gap-3">
                                  <span aria-hidden="true" className="mt-[0.55em] size-2 shrink-0 rotate-45 bg-heart" />
                                  <span>{typeset(item)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {details?.motto && (
                      <figure className="mt-10 border-l-4 border-heart pl-5">
                        <blockquote className="text-xl font-italic md:text-2xl">
                          {locale === "fr" ? typeset(`« ${details.motto.fr} »`) : `\u201c${details.motto.en}\u201d`}
                        </blockquote>
                        <figcaption className="mt-2 text-base text-muted-ink">{dict.partners.motto_label}</figcaption>
                      </figure>
                    )}

                    {details?.projectSlug ? (
                      <Button asChild variant="outline" className="mt-8">
                        <Link href={href(locale, "projects", details.projectSlug)}>{dict.projects.view_project}</Link>
                      </Button>
                    ) : (
                      network.cta_button &&
                      !isPlaceholderHref(network.cta_button.href) && (
                        <Button asChild variant="outline" className="mt-8">
                          <LocalizedLink href={network.cta_button.href}>{network.cta_button.label}</LocalizedLink>
                        </Button>
                      )
                    )}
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
