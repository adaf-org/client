import { ArrowRight, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CountUp } from "@/components/ds/CountUp"
import { PageHeader } from "@/components/ds/PageHeader"
import { Section } from "@/components/ds/Section"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import type { Dictionary } from "@/lib/dictionaries"
import { PARTNERS_HEADER_PHOTO } from "@/lib/header-photos"
import type { Locale } from "@/lib/i18n"
import { PARTNERS_PAGE_IDS } from "@/lib/contants"
import { figureSuffix } from "@/lib/home-content"
import { isListedPartner, networkDetails, partnerProfile, type PartnerGroup } from "@/lib/partners-content"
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
  const profiled = (brand?.brands ?? [])
    .filter((partner) => isListedPartner(partner.name))
    .map((partner) => ({ partner, profile: partnerProfile(partner.name) }))
  const groupTitles: Record<PartnerGroup | "other", string> = {
    financial: dict.partners.financial_partners,
    academic: dict.partners.academic_partners,
    other: dict.partners.other_partners,
  }
  const partnerGroups = (["financial", "academic", "other"] as const).map((key) => ({
    key,
    title: groupTitles[key],
    partners: profiled.filter(({ profile }) => (profile?.group ?? "other") === key),
  }))

  return (
    <>
      <PageHeader
        title={typeset(hero?.title) || dict.navigation.partners}
        intro={typeset(hero?.description)}
        image={{ url: PARTNERS_HEADER_PHOTO.src, alt: PARTNERS_HEADER_PHOTO.alt[locale] }}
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
              const logo = details?.logo ?? network.logo?.url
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
                      // Wide screens: a 4:5 frame at the top rather than the whole column (as tall as
                      // the text), so a landscape photo is not blown up; the blush band below holds the logo.
                      <div className="absolute inset-0 overflow-hidden md:bottom-auto md:aspect-[4/5] md:max-h-full">
                        <Image
                          src={cover.src}
                          alt={cover.alt[locale]}
                          fill
                          sizes="(min-width: 768px) 40vw, 100vw"
                          className="object-cover"
                          style={{ objectPosition: cover.focus }}
                        />
                      </div>
                    )}
                    {logo && (
                      <div
                        className={cn(
                          "flex items-center justify-center rounded-xl bg-white p-3 shadow-[0_12px_32px_-8px_rgb(0_0_0/0.45)] ring-4 ring-white/60",
                          cover
                            ? "absolute bottom-5 left-5 size-32 sm:size-36 md:bottom-6 md:left-6 md:size-44"
                            : "absolute inset-0 m-auto size-48",
                        )}
                      >
                        <Image src={logo} alt="" width={176} height={176} className="size-full object-contain" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col p-7 sm:p-10 md:col-span-7 lg:p-12">
                    <h3 className="text-4xl leading-none tracking-[-0.01em] md:text-5xl">{displayName(network.name)}</h3>
                    {details?.fullName && (
                      <p className="mt-3 text-lg font-semibold text-heart-ink">{details.fullName[locale]}</p>
                    )}
                    <p className="mt-6 text-lg leading-relaxed">{typeset(details?.description?.[locale] ?? network.description)}</p>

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

      {profiled.length > 0 && (
        <Section
          id={PARTNERS_PAGE_IDS.BRAND}
          tone="mist"
          title={typeset(brand.title)}
          intro={typeset(brand.description)}
        >
          {/* Partners grouped by kind, each a card: logo, kind, name, what it does with ADAF. */}
          <div className="space-y-14">
            {partnerGroups.map(
              (group) =>
                group.partners.length > 0 && (
                  <div key={group.key}>
                    <h3 className="mb-6 text-2xl">{group.title}</h3>
                    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {group.partners.map(({ partner, profile }) => (
                        <li
                          key={partner.name}
                          className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_10px_30px_-14px_rgb(109_13_20/0.22)] ring-1 ring-line"
                        >
                          <div className="relative h-44 border-b border-line">
                            {partner.logo?.url && (
                              <Image
                                src={partner.logo.url}
                                alt=""
                                fill
                                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 80vw"
                                className="object-contain p-5"
                              />
                            )}
                          </div>
                          <div className="flex flex-1 flex-col p-6">
                            {profile && <p className="text-sm font-semibold text-heart-ink">{profile.kind[locale]}</p>}
                            <h4 className="mt-1 text-xl">{profile?.name?.[locale] ?? partner.name.trim()}</h4>
                            {profile?.description && (
                              <p className="mt-3 text-base text-muted-ink">{typeset(profile.description[locale])}</p>
                            )}
                            {profile?.website && (
                              <a
                                href={profile.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 font-semibold text-heart-ink underline decoration-transparent underline-offset-4 hover:decoration-current"
                              >
                                {dict.partners.website}
                                <ArrowUpRight aria-hidden="true" className="size-4" />
                                <span className="sr-only">
                                  {" "}
                                  {profile?.name?.[locale] ?? partner.name.trim()} ({dict.contact.new_tab})
                                </span>
                              </a>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
            )}
          </div>
        </Section>
      )}
    </>
  )
}
