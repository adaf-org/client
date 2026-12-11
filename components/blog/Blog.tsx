import { Container } from "@/components/ds/Container"
import { PageHeader } from "@/components/ds/PageHeader"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import type { BlogData } from "@/types"
import { BlogGrid } from "./BlogGrid"
import { MagazineFeature } from "./MagazineFeature"

interface BlogProps {
  blogData: BlogData
  locale: Locale
  dict: Dictionary
}

export function Blog({ blogData, locale, dict }: Readonly<BlogProps>) {
  return (
    <>
      <PageHeader
        title={typeset(blogData.pageData?.title) || dict.navigation.news}
        intro={typeset(blogData.pageData?.description)}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.news }]}
      />
      <Container className="py-14 md:py-20">
        {/* No articles yet: present the magazine instead of an empty list. */}
        {blogData.posts?.length ? (
          <BlogGrid posts={blogData.posts} locale={locale} labels={dict.news} />
        ) : (
          <MagazineFeature locale={locale} labels={dict.news} />
        )}
      </Container>
    </>
  )
}
