import Link from "next/link"
import { Container } from "@/components/ds/Container"
import { PhotoHeader } from "@/components/ds/PhotoHeader"
import { Section } from "@/components/ds/Section"
import { ProjectLinks } from "@/components/projects/ProjectLinks"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import type { NewsQuery } from "@/lib/news"
import { NEWS_HEADER_PHOTO } from "@/lib/news-photos"
import { PROJECTS } from "@/lib/projects"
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

  return (
    <>
      <PhotoHeader
        title={typeset(blogData.pageData?.title) || dict.navigation.news}
        intro={typeset(blogData.pageData?.description)}
        photo={{ src: NEWS_HEADER_PHOTO.src, alt: NEWS_HEADER_PHOTO.alt[locale], position: NEWS_HEADER_PHOTO.position }}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.news }]}
      />

      {hasPosts && (
        <Section title={dict.navigation.news} hideTitle>
          <BlogGrid posts={blogData.posts} query={query} locale={locale} labels={dict.news} />
        </Section>
      )}

      <section aria-labelledby="magazine-title" className={cn("py-16 md:py-24", hasPosts && "bg-mist")}>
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
    </>
  )
}
