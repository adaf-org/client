import Image from "next/image"
import Link from "next/link"
import { Breadcrumbs } from "@/components/ds/Breadcrumbs"
import { CountUp } from "@/components/ds/CountUp"
import { Container } from "@/components/ds/Container"
import { NdopBand } from "@/components/ds/NdopBand"
import { Section } from "@/components/ds/Section"
import { ProjectLinks } from "@/components/projects/ProjectLinks"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import { donatePageContent } from "@/lib/donate-content"
import { FIGURES_SOURCE, KEY_FIGURES, MISSION, figureSuffix } from "@/lib/home-content"
import { NEWS_HEADER_PHOTO } from "@/lib/news-photos"
import type { Locale } from "@/lib/i18n"
import { ISSUES, MAGAZINE_TITLE } from "@/lib/magazine"
import type { NewsQuery } from "@/lib/news"
import { PROJECTS, projectName } from "@/lib/projects"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"
import type { BlogData } from "@/types"
import { BlogGrid } from "./BlogGrid"
import { MagazineFeature } from "./MagazineFeature"

interface BlogProps {
  blogData: BlogData
  query: NewsQuery
  locale: Locale
  dict: Dictionary
}

export function Blog({ blogData, query, locale, dict }: Readonly<BlogProps>) {
  const hasPosts = Boolean(blogData.posts?.length)
  const title = typeset(blogData.pageData?.title) || dict.navigation.news
  const intro = typeset(blogData.pageData?.description)

  return (
    // Plain newsprint: no site paper texture behind the news.
    <div className="bg-paper">
      {/* A blog masthead: the title and what the blog is about, then the page photo. */}
      <header>
        <Container className="pt-8 pb-10 md:pt-10 md:pb-14">
          <Breadcrumbs
            label={dict.a11y.breadcrumb}
            items={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.news }]}
          />
          <h1 className="mt-8 max-w-4xl font-news text-5xl leading-[1.04] tracking-[-0.01em] text-balance lg:text-7xl">{title}</h1>
          {intro && <p className="mt-6 max-w-[42rem] text-lg text-muted-ink md:text-xl">{intro}</p>}
        </Container>
        <div className="relative aspect-[16/9] max-h-[75vh] w-full overflow-hidden saver:hidden md:aspect-[21/9]">
          <Image
            src={NEWS_HEADER_PHOTO.src}
            alt={NEWS_HEADER_PHOTO.alt[locale]}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: NEWS_HEADER_PHOTO.position }}
          />
        </div>
        <NdopBand tone="heart" className="mt-12 md:mt-16" />
      </header>

      {hasPosts && (
        <Section title={dict.navigation.news} hideTitle className="pt-10 md:pt-14">
          <BlogGrid
            posts={blogData.posts}
            query={query}
            locale={locale}
            labels={dict.news}
            aside={<Sidebar locale={locale} dict={dict} />}
          />
        </Section>
      )}

      <section aria-labelledby="magazine-title" className={cn("scroll-mt-28 py-16 md:py-24", hasPosts && "bg-mist")}>
        <Container>
          <MagazineFeature locale={locale} labels={dict.news} />
        </Container>
      </section>

      {/* No articles yet: say so, and point to the projects in the meantime. */}
      {!hasPosts && (
        <Section
          id="projects"
          className="pt-0 md:pt-0"
          title={dict.news.projects_title}
          intro={typeset(dict.news.news_soon)}
          aside={
            <Link
              href={href(locale, "projects")}
              className="text-base font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"
            >
              {dict.projects.all_projects}
            </Link>
          }
        >
          <ProjectLinks projects={PROJECTS} locale={locale} className="lg:grid-cols-3" />
        </Section>
      )}
    </div>
  )
}

/**
 * Under the search: the latest magazine issue, who publishes the blog, ADAF's
 * figures and projects, then a donation box that stays in view while the list
 * scrolls past (only once the donation page exists).
 */
function Sidebar({ locale, dict }: Readonly<{ locale: Locale; dict: Dictionary }>) {
  const latest = ISSUES[0]
  const canDonate = Boolean(donatePageContent())
  const sideLink = "text-sm font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"

  return (
    <>
      {latest && (
        <section aria-labelledby="side-magazine" className="border-t border-line pt-8">
          <h2 id="side-magazine" className="text-xl">
            {dict.news.magazine_side}
          </h2>
          <div className="mt-5 flex gap-5">
            <Image
              src={latest.cover.src}
              alt=""
              width={latest.cover.width}
              height={latest.cover.height}
              sizes="112px"
              className="h-auto w-28 shrink-0 self-start rounded-sm shadow-[0_8px_20px_-10px_rgb(31_26_28/0.5)]"
            />
            <div>
              <p className="font-semibold">
                <cite className="not-italic">{MAGAZINE_TITLE}</cite>
              </p>
              <p className="text-sm text-muted-ink">
                {dict.news.magazine_issue.replace("{number}", String(latest.number))}, {latest.date[locale]}
              </p>
              <p className="mt-3 text-sm">{typeset(latest.headline[locale])}</p>
              <a
                href="#magazine-title"
                className="mt-3 inline-block text-sm font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"
              >
                {dict.news.magazine_side_link}
              </a>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="side-about" className="border-t border-line pt-8">
        <h2 id="side-about" className="text-xl">
          {dict.news.published_by} ADAF
        </h2>
        <p className="mt-3 text-base text-muted-ink">{typeset(MISSION[locale])}</p>
        <Link
          href={href(locale, "about")}
          className="mt-3 inline-block text-sm font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"
        >
          {dict.news.about_adaf}
        </Link>
      </section>

      <section aria-labelledby="side-figures" className="border-t border-line pt-8">
        <h2 id="side-figures" className="text-xl">
          {dict.news.figures_side}
        </h2>
        <dl className="mt-5 divide-y divide-line">
          {KEY_FIGURES.map((figure) => (
            <div key={figure.label.en} className="py-3 first:pt-0">
              <dt className="sr-only">{figure.label[locale]}</dt>
              <dd className="font-news text-3xl leading-none text-heart-ink tabular-nums">
                <CountUp
                  value={figure.value}
                  locale={locale}
                  decimals={figure.decimals}
                  suffix={figureSuffix(figure, locale)}
                  plain={figure.isYear}
                  still={figure.isYear}
                />
              </dd>
              <dd aria-hidden="true" className="mt-1.5 text-sm text-muted-ink">
                {typeset(figure.label[locale])}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-muted-ink">{typeset(FIGURES_SOURCE[locale])}</p>
      </section>

      <section aria-labelledby="side-projects" className="border-t border-line pt-8">
        <h2 id="side-projects" className="text-xl">
          {dict.news.projects_side}
        </h2>
        <ul className="mt-4 divide-y divide-line">
          {PROJECTS.map((project) => (
            <li key={project.slug}>
              <Link href={href(locale, "projects", project.slug)} className="group block py-3 no-underline">
                <span className="block font-semibold text-ink group-hover:text-heart-ink group-hover:underline">
                  {projectName(project, locale)}
                </span>
                <span className="block text-sm text-muted-ink">
                  {[project.domain[locale], project.period?.[locale]].filter(Boolean).join(" · ")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href={href(locale, "projects")} className={cn("mt-2 inline-block", sideLink)}>
          {dict.projects.all_projects}
        </Link>
      </section>

      {canDonate && (
        <section aria-labelledby="side-support" className="rounded-md bg-mist p-6 lg:sticky lg:top-28">
          <h2 id="side-support" className="text-xl">
            {dict.news.support_side_title}
          </h2>
          <p className="mt-3 text-base text-muted-ink">{typeset(dict.news.support_side_body)}</p>
          <Button asChild className="mt-5 min-h-12 w-full">
            <Link href={href(locale, "donate")}>{dict.navigation.donate}</Link>
          </Button>
        </section>
      )}
    </>
  )
}
