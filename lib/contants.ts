export const SITE_NAME = 'ADAF'

export const DEFAULT_OG_IMAGE = {
  url: 'https://res.cloudinary.com/daw6bzj8m/image/upload/v1755099530/Adaf_logo_19c3319273.png',
  width: 1200,
  height: 630,
  alt: 'ADAF Logo',
}

export const ROUTES_PAGES = {
  HOME: '/',
  ABOUT: '/about',
  PROJECTS: '/projects',
  IMPACT: '/impact',
  PARTNERS: '/partners',
  BLOG: '/blog',
  GET_INVOLVED: '/get-involved',
  CONTACT: '/contact',
}

export const HOME_PAGE_IDS = {
    HERO: 'hero',
    FOCUS_AREA: 'focus-area',
    TESTIMONIAL: 'testimonial',
    INDUSTRIES: 'industries',
    EXPERT_INSIGHT: 'expert-insight',
}

export const GLOBAL_IDS = {
    HEADER : 'header',
    FOOTER : 'footer',
}

export const PARTNERS_PAGE_IDS = {
  HERO: 'hero',
  PRODUCT: 'product',
  BRAND: 'brand',
}

/**
 * Centralized cache tags for ISR revalidation
 * Used across API client and webhook revalidation
 */
export const CACHE_TAGS = {
  // Blog page hero metadata (from client-blog single type)
  BLOG_PAGE: 'blog-page',
  BLOG_PAGE_EN: 'blog-page-en',
  BLOG_PAGE_FR: 'blog-page-fr',

  // Blog posts list & detail (from client-post collection type)
  BLOG_POSTS: 'blog-posts',
  BLOG_POSTS_EN: 'blog-posts-en',
  BLOG_POSTS_FR: 'blog-posts-fr',

  // Page content
  HOME_PAGE: 'home-page',
  HOME_PAGE_EN: 'home-page-en',
  HOME_PAGE_FR: 'home-page-fr',

  ABOUT_PAGE: 'about-page',
  ABOUT_PAGE_EN: 'about-page-en',
  ABOUT_PAGE_FR: 'about-page-fr',

  PARTNERS_PAGE: 'partners-page',
  PARTNERS_PAGE_EN: 'partners-page-en',
  PARTNERS_PAGE_FR: 'partners-page-fr',

  // Global data
  GLOBAL_DATA: 'global-data',
  GLOBAL_DATA_EN: 'global-data-en',
  GLOBAL_DATA_FR: 'global-data-fr',

  // System data
  LOCALES: 'locales',
  PAGES: 'pages',
} as const

/**
 * Helper functions to generate locale-specific cache tags
 */
export const getCacheTags = {
  blogPage: (locale?: string) => [
    CACHE_TAGS.BLOG_PAGE,
    ...(locale ? [`${CACHE_TAGS.BLOG_PAGE}-${locale}` as const] : [])
  ],

  blogPosts: (locale?: string) => [
    CACHE_TAGS.BLOG_POSTS,
    ...(locale ? [`${CACHE_TAGS.BLOG_POSTS}-${locale}` as const] : [])
  ],

  homePage: (locale?: string) => [
    CACHE_TAGS.HOME_PAGE,
    ...(locale ? [`${CACHE_TAGS.HOME_PAGE}-${locale}` as const] : [])
  ],

  aboutPage: (locale?: string) => [
    CACHE_TAGS.ABOUT_PAGE,
    ...(locale ? [`${CACHE_TAGS.ABOUT_PAGE}-${locale}` as const] : [])
  ],

  partnersPage: (locale?: string) => [
    CACHE_TAGS.PARTNERS_PAGE,
    ...(locale ? [`${CACHE_TAGS.PARTNERS_PAGE}-${locale}` as const] : [])
  ],

  globalData: (locale?: string) => [
    CACHE_TAGS.GLOBAL_DATA,
    ...(locale ? [`${CACHE_TAGS.GLOBAL_DATA}-${locale}` as const] : [])
  ],
}