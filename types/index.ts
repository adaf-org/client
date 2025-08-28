export interface Language {
    id: number
    documentId: string
    name: string
    code: string
    createdAt: string
    updatedAt: string
    publishedAt: string
    isDefault: boolean
  }
  
  export interface ImageAsset {
    url: string
    alt: string | null
  }
  
  export interface NavigationTab {
    label: string
    href: string
  }
  
  export interface SocialLink {
    platform: string
    url: string
    icon: string
  }
  
  export interface QuickLink {
    label: string
    href: string
  }
  
  export interface CTAButton {
    label: string
    href: string
  }
  
  export interface CTA {
    title: string
    description: string
    primary_button: CTAButton
    secondary_button: CTAButton
    background_image: ImageAsset
  }
  
  export interface Header {
    logo: ImageAsset
    navigation_tabs: NavigationTab[]
  }
  
  export interface Footer {
    title: string
    description: string
    contact_phone: string
    contact_email: string
    contact_address: string
    copyright_text: string
    quick_links: QuickLink[]
    social_links: SocialLink[]
    cta: CTA
  }
  
  export interface GlobalData {
    header: Header
    footer: Footer
    localizations: string[]
  }
  
  export interface Statistic {
    label: string
    value: string
  }
  
  export interface CommitmentStatistics {
    title: string
    description: string
    statistics: Statistic[]
  }
  
  export interface Section {
    title: string
    description: string
    image?: ImageAsset
  }
  
  export interface TeamMember {
    name: string
    position: string
    image: ImageAsset | null
  }
  
  export interface LeadershipTeam {
    title: string
    description: string
    members: TeamMember[]
  }
  
  export interface Benefit {
    title: string
    description: string | null
  }
  
  export interface WhyChooseUs {
    title: string
    description: string
    image: ImageAsset
    benefits: Benefit[]
  }
  
  export interface AboutData {
    hero: Section
    commitment_statistics: CommitmentStatistics
    mission: Section
    vision: Section
    leadership_team: LeadershipTeam
    why_choose_us: WhyChooseUs
    localizations: string[]
  }
  
  export interface Product {
    logo: ImageAsset
    description: string
    cta_button: CTAButton
  }
  
  export interface ProductSection {
    tabs: NavigationTab[]
    products: Product[]
  }
  
  export interface Brand {
    name: string
    logo: ImageAsset
  }
  
  export interface BrandSection {
    title: string
    description: string
    brands: Brand[]
  }
  
  export interface Hero {
    title: string
    description: string
    cta_button?: CTAButton
    primary_button?: CTAButton
    secondary_button?: CTAButton
    image: ImageAsset
  }
  
  export interface PartnersData {
    hero: Hero
    product: ProductSection
    brand: BrandSection
    localizations: string[]
  }
  
  export interface AboutIntro {
    tagline: string
    title: string
    description: string
    cta_button: CTAButton
    image: ImageAsset
  }

  export interface FocusAreaItem {
    title: string
    description: string
    cta: CTAButton
  }

  export interface FocusArea {
    home_areas: FocusAreaItem[]
  }

  export interface TestimonialItem {
    author_name: string
    author_role: string
    author_location: string
    avatar: ImageAsset | null
    quote: string
  }

  export interface TestimonialSectionData {
    tagline: string
    title: string
    testimonials: TestimonialItem[]
  }

  export interface IndustryItem {
    icon: string
    title: string
    description: string
    cta: CTAButton
  }

  export interface IndustrySectionData {
    tagline: string
    title: string
    description: string
    industries: IndustryItem[]
  }

  export interface InsightItem {
    title: string
    description: string
    image: ImageAsset
  }

  export interface ExpertInsightSectionData {
    title: string
    description: string
    cta_button: CTAButton
    insights: InsightItem[]
  }

export interface HomeData {
  hero: Hero
  about_intro: AboutIntro
  focus_area: FocusArea
  testimonial: TestimonialSectionData
  industrie: IndustrySectionData
  expert_insight: ExpertInsightSectionData
  localizations: string[]
}

export interface BlogPost {
  id: number
  title: string
  description: string
  tag: string
  author_name: string
  author_image: ImageAsset | null
  post_image: ImageAsset | null
  post_content: string
}

export interface BlogPostsSection {
  title: string
  description: string
  posts: BlogPost[]
}

export interface BlogData {
  posts: BlogPostsSection
  localizations: string[]
}

export interface ApiResponse<T> {
  data: T
  meta?: unknown
}

export enum SupportedLocales {
  EN = "en",
  FR = "fr",
}

export enum ApiEndpoints {
  LOCALES = "/api/i18n/locales",
  CLIENT_GLOBAL = "/api/client-global/clean",
  CLIENT_HOME = "/api/client-home/clean",
  CLIENT_ABOUT = "/api/client-about/clean",
  CLIENT_PARTNER = "/api/client-partner/clean",
  CLIENT_BLOG = "/api/client-blog/clean",
}

export enum BlogFilterOptions {
  SEARCH = "search",
  TAG = "tag"
}

export enum BlogTagOptions {
  ALL = "all",
}

export enum EmptyStateType {
  NO_DATA = "no_data",
  NO_RESULTS = "no_results",
  ERROR = "error",
  LOADING = "loading"
}

export enum EmptyStateIcon {
  CLOUD = "cloud",
  SEARCH = "search",
  TRIANGLE_ALERT = "triangle_alert"
}