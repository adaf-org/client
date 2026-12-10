import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/ds/PageHeader"
import { Section } from "@/components/ds/Section"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { PARTNERS_PAGE_IDS } from "@/lib/contants"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { isPlaceholderHref } from "@/lib/utils"
import type { PartnersData } from "@/types"

interface PartnersProps {
  partnersData: PartnersData
  dict: Dictionary
  locale: Locale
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
          <ul className="grid gap-12 md:grid-cols-2 md:gap-10">
            {networks.map((network) => (
              <li key={network.name} className="border-t-[3px] border-heart pt-8">
                <div className="flex items-center gap-5">
                  {network.logo?.url && (
                    <Image
                      src={network.logo.url}
                      alt=""
                      width={72}
                      height={72}
                      className="size-18 shrink-0 rounded-full border border-line object-contain"
                    />
                  )}
                  <h3 className="text-2xl md:text-3xl">{network.name}</h3>
                </div>
                <p className="mt-5 text-lg">{typeset(network.description)}</p>
                {network.cta_button && !isPlaceholderHref(network.cta_button.href) && (
                  <Button asChild variant="outline" className="mt-6">
                    <LocalizedLink href={network.cta_button.href}>{network.cta_button.label}</LocalizedLink>
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {brand?.brands?.length > 0 && (
        <Section id={PARTNERS_PAGE_IDS.BRAND} tone="mist" title={typeset(brand.title)} intro={typeset(brand.description)}>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
            {brand.brands.map((partner) => (
              <li key={partner.name} className="flex flex-col items-center justify-between gap-4 bg-white px-4 py-8 text-center">
                <div className="relative h-16 w-full">
                  {partner.logo?.url && (
                    <Image src={partner.logo.url} alt="" fill sizes="160px" className="object-contain" />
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
