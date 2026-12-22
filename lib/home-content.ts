import type { Locale } from "@/lib/i18n"

/**
 * Home page content that the CMS does not hold yet (Home v2 moves it there in
 * phase 4). Source: ADAF's presentation deck (Aug. 2026), the authoritative
 * text for figures and fields of action. MC² figures stop at end 2019, when
 * ADAF stopped following that network: always show them with that date.
 */

type Text = Record<Locale, string>

/** Photo slots, filled from public/images/home/<slot>.(jpg|webp|png); see lib/home-images.ts. */
export type HomeImageSlot =
  | "hero-office"
  | "hero-1"
  | "hero-2"
  | "hero-3"
  | "hero-4"
  | "mosaic-1"
  | "mosaic-2"
  | "field-microfinance"
  | "field-agriculture"
  | "field-education"
  | "field-social"
  | "field-research"
  | "flagship-muffa"
  | "insight-1"
  | "insight-2"
  | "insight-3"

/**
 * Hero slideshow, in order: what visitors see first. Institutional photos
 * ADAF's own head office first, then the people it works with: farmers in
 * their field, traders at a fruit market, a team at work in the fields,
 * young people working wood. Subjects sit on the right: the hero card covers the left
 * half on wide screens.
 */
export const HERO_SLIDES: HomeImageSlot[] = ["hero-office", "hero-1", "hero-2", "hero-3", "hero-4"]

/**
 * CSS object-position for hero slides that need it (centred otherwise). The
 * full-screen hero crops the head office to its middle floors: keep the
 * roofline in frame so it reads as a building.
 */
export const HERO_FOCUS: Partial<Record<HomeImageSlot, string>> = { "hero-office": "50% 8%" }

/** Photos for the CMS expert insights, by position, until the CMS images are replaced. */
export const INSIGHT_SLOTS: HomeImageSlot[] = ["insight-1", "insight-2", "insight-3"]

export interface KeyFigure {
  value: number
  /** Digits after the decimal separator (2.9 → 1). */
  decimals?: number
  /** Written after the number, e.g. "+" or a unit (per language when it differs). */
  suffix?: string | Text
  /** A year: no thousands separator, no count-up. */
  isYear?: boolean
  label: Text
}

/** A figure's suffix in the given language. */
export function figureSuffix(figure: KeyFigure, locale: Locale): string {
  if (!figure.suffix) return ""
  return typeof figure.suffix === "string" ? figure.suffix : figure.suffix[locale]
}

export const MISSION: Text = {
  fr: "Depuis 1992, ADAF aide les populations rurales du Cameroun à se développer par elles-mêmes : microfinance de proximité, coopératives agricoles, éducation et promotion de la femme.",
  en: "Since 1992, ADAF has helped rural communities in Cameroon develop by their own means: local microfinance, farming cooperatives, education and the advancement of women.",
}

export const KEY_FIGURES: KeyFigure[] = [
  {
    value: 1992,
    isYear: true,
    label: { fr: "création d'ADAF, autorisée au Cameroun depuis 1994", en: "ADAF founded, authorised in Cameroon since 1994" },
  },
  {
    value: 125,
    label: {
      fr: "mutuelles de développement rural MC² en activité dans les 10 régions du Cameroun (fin 2019)",
      en: "MC² rural development mutuals operating in all 10 regions of Cameroon (end of 2019)",
    },
  },
  {
    value: 2.9,
    decimals: 1,
    suffix: "\u00a0M",
    label: { fr: "personnes touchées par le réseau MC² (fin 2019)", en: "people reached by the MC² network (end of 2019)" },
  },
  {
    value: 500,
    suffix: "+",
    label: {
      fr: "microentreprises financées par le fonds MITFUND, pour plus de 1,5 milliard FCFA",
      en: "micro-enterprises financed by the MITFUND fund, for over 1.5 billion FCFA",
    },
  },
]

export const FIGURES_SOURCE: Text = {
  fr: "Source : ADAF. Les chiffres MC² s'arrêtent fin 2019, date à laquelle ADAF a cessé le suivi de ce réseau.",
  en: "Source: ADAF. MC² figures stop at the end of 2019, when ADAF stopped following that network.",
}

export interface Field {
  id: string
  image: HomeImageSlot
  title: Text
  text: Text
  /**
   * More photos for the live tile, after the slot photo: its own, in
   * public/images/home/fields/, none shown on another page (Unsplash licence).
   */
  morePhotos: string[]
  /** Short lines the live text tile cycles through (ADAF deck, slides 9–15). */
  facts: Record<Locale, string[]>
}

export const FIELDS: Field[] = [
  {
    id: "microfinance",
    image: "field-microfinance",
    title: { fr: "Microfinance", en: "Microfinance" },
    text: {
      fr: "Création et accompagnement des mutuelles de développement rural MC² et des MUFFA : formation, assistance comptable et informatique, contrôle, audit et recherche de partenaires.",
      en: "Setting up and supporting MC² rural development mutuals and MUFFA: training, accounting and IT support, control, audit and finding partners.",
    },
    morePhotos: [
      "/images/home/fields/microfinance-1.jpg", // Unsplash ME416b6sp2I
      "/images/home/fields/microfinance-2.jpg", // Unsplash iVuCh933dHw
      "/images/home/fields/microfinance-3.jpg", // Unsplash tE9Qsv_eV2o
    ],
    facts: {
      fr: [
        "125 mutuelles de développement rural MC² dans les 10 régions (fin 2019)",
        "15 unités MUFFA dans 5 régions",
        "Formation, audit, contrôle et assistance comptable",
      ],
      en: [
        "125 MC² rural development mutuals in all 10 regions (end of 2019)",
        "15 MUFFA units in 5 regions",
        "Training, audit, control and accounting support",
      ],
    },
  },
  {
    id: "agriculture",
    image: "field-agriculture",
    title: { fr: "Agriculture", en: "Agriculture" },
    text: {
      fr: "Organisation des producteurs en coopératives, assistance technique aux projets agricoles et appui à la recherche agricole.",
      en: "Organising farmers into cooperatives, technical support for farming projects and backing for agricultural research.",
    },
    morePhotos: [
      "/images/home/fields/agriculture-1.jpg", // Unsplash rmxtNwz4NI4
      "/images/home/fields/agriculture-2.jpg", // Unsplash xEBm0nYmktE
      "/images/home/fields/agriculture-3.jpg", // Unsplash CNmwdjO06oo
    ],
    facts: {
      fr: [
        "Plus d'une dizaine de coopératives de producteurs",
        "Crédit de groupe, intrants et vente des récoltes",
        "Appui à la recherche agricole",
      ],
      en: [
        "More than ten producer cooperatives",
        "Group credit, farm inputs and selling the harvest",
        "Backing for agricultural research",
      ],
    },
  },
  {
    id: "education",
    image: "field-education",
    title: { fr: "Technologie et éducation", en: "Technology and education" },
    text: {
      fr: "Formation des agents des MC² et des MUFFA ; formation et recherche en ingénierie, management et développement avec le PKFokam Institute of Excellence ; formation des jeunes aux métiers du bois et aux métiers techniques.",
      en: "Training MC² and MUFFA staff; training and research in engineering, management and development with the PKFokam Institute of Excellence; training young people in woodwork and technical trades.",
    },
    morePhotos: [
      "/images/home/fields/education-1.jpg", // Unsplash IgUR1iX0mqM
      "/images/home/fields/education-2.jpg", // Unsplash uXm0GN-7v7M
    ],
    facts: {
      fr: [
        "Formation initiale des agents MC² et MUFFA",
        "PKFokam Institute of Excellence",
        "Ingénierie, management et développement",
        "Métiers du bois et métiers techniques",
      ],
      en: [
        "Initial training for MC² and MUFFA staff",
        "PKFokam Institute of Excellence",
        "Engineering, management and development",
        "Woodwork and technical trades",
      ],
    },
  },
  {
    id: "social",
    image: "field-social",
    title: { fr: "Action sociale", en: "Social action" },
    text: {
      fr: "Actions sociales dans l'éducation, la santé et la culture : tables-bancs et équipements didactiques pour les écoles, équipements médicaux pour des pavillons d'hôpitaux, foyers communautaires et promotion des activités féminines.",
      en: "Social work in education, health and culture: desks, benches and other teaching equipment for schools, medical equipment for hospital wards, community centres and support for women's activities.",
    },
    morePhotos: [
      "/images/home/fields/social-1.jpg", // Unsplash jEEYZsaxbH4
      "/images/home/fields/social-2.jpg", // Unsplash YcWywyu4L68
    ],
    facts: {
      fr: [
        "Tables-bancs et équipements didactiques pour les écoles de Njombe, Fongo-Tongo et Foto",
        "Équipements médicaux pour des pavillons d'hôpital à Baham et Bafoussam",
        "Plus de 40 immeubles sièges de MC² construits",
      ],
      en: [
        "Desks, benches and teaching equipment for schools in Njombe, Fongo-Tongo and Foto",
        "Medical equipment for hospital wards in Baham and Bafoussam",
        "Over 40 MC² head office buildings built",
      ],
    },
  },
  {
    id: "research",
    image: "field-research",
    title: { fr: "Recherche et conseil", en: "Research and consulting" },
    text: {
      fr: "Études sur la microfinance, la micro-assurance et le développement ; études de faisabilité et d'impact, enquêtes de satisfaction auprès des membres des MC² et des MUFFA, notation annuelle des MC², plans d'affaires et conception de produits financiers.",
      en: "Studies on microfinance, micro-insurance and development; feasibility and impact studies, satisfaction surveys of MC² and MUFFA members, yearly ratings of the MC², business plans and financial product design.",
    },
    morePhotos: [
      "/images/home/fields/research-1.jpg", // Unsplash U7zb_4mTVPQ
      "/images/home/fields/research-2.jpg", // Unsplash CFHsasTZQsY
    ],
    facts: {
      fr: [
        "Microfinance, micro-assurance et développement",
        "Études de faisabilité et d'impact",
        "Enquêtes de satisfaction auprès des membres",
        "Notation annuelle des performances des MC²",
        "Plans d'affaires et produits financiers",
      ],
      en: [
        "Microfinance, micro-insurance and development",
        "Feasibility and impact studies",
        "Member satisfaction surveys",
        "Yearly performance ratings of the MC²",
        "Business plans and financial products",
      ],
    },
  },
]

export const FLAGSHIP = {
  title: {
    fr: "La MUFFA, un réseau d'établissements de microfinance créé par et pour les femmes",
    en: "MUFFA: a network of microfinance institutions created by and for women",
  } satisfies Text,
  /** From MUFFA's 2025 calendar (lib/muffa.ts), plus ADAF's role. */
  text: {
    fr: "La MUFFA est un réseau d'établissements de microfinance créé et géré par des femmes, selon le principe « une femme, une voix ». Il offre aux femmes à faible revenu l'épargne, le crédit, la micro-assurance et le transfert d'argent, ainsi qu'un accompagnement : éducation financière, conseil et suivi.",
    en: "MUFFA is a network of microfinance institutions created and managed by women, on the principle of “one woman, one vote”. It offers women on low incomes savings, credit, micro-insurance and money transfer, with support: financial education, advice and follow-up.",
  } satisfies Text,
  role: {
    fr: "ADAF accompagne la création, la gestion et le contrôle de ses établissements.",
    en: "ADAF supports the creation, management and control of its institutions.",
  } satisfies Text,
  figures: [
    { value: 148176, label: { fr: "personnes touchées", en: "people reached" } },
    { value: 31820, label: { fr: "membres", en: "members" } },
    { value: 15, label: { fr: "unités dans 5 régions", en: "units in 5 regions" } },
    { value: 21.8, decimals: 1, suffix: { fr: "\u00a0Md", en: "\u00a0bn" }, label: { fr: "FCFA de crédits accordés", en: "FCFA in loans granted" } },
  ] satisfies KeyFigure[],
}
