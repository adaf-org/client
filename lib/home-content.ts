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

/** Hero slideshow, in order. */
export const HERO_SLIDES: HomeImageSlot[] = ["hero-1", "hero-2", "hero-3", "hero-4"]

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
  fr: "Depuis 1992, l'ADAF aide les populations rurales du Cameroun à se développer par elles-mêmes : microfinance de proximité, coopératives agricoles, éducation et promotion de la femme.",
  en: "Since 1992, ADAF has helped rural communities in Cameroon develop by their own means: local microfinance, farming cooperatives, education and the advancement of women.",
}

export const KEY_FIGURES: KeyFigure[] = [
  {
    value: 1992,
    isYear: true,
    label: { fr: "création de l'ADAF, autorisée au Cameroun depuis 1994", en: "ADAF founded, authorised in Cameroon since 1994" },
  },
  {
    value: 125,
    label: {
      fr: "microbanques MC² en activité dans les 10 régions du Cameroun (fin 2019)",
      en: "MC² microbanks operating in all 10 regions of Cameroon (end of 2019)",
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
  fr: "Source : ADAF. Les chiffres MC² s'arrêtent fin 2019, date à laquelle l'ADAF a cessé le suivi de ce réseau.",
  en: "Source: ADAF. MC² figures stop at the end of 2019, when ADAF stopped following that network.",
}

export interface Field {
  id: string
  image: HomeImageSlot
  title: Text
  text: Text
}

export const FIELDS: Field[] = [
  {
    id: "microfinance",
    image: "field-microfinance",
    title: { fr: "Microfinance", en: "Microfinance" },
    text: {
      fr: "Création et accompagnement des microbanques MC² et des MUFFA : formation, assistance comptable et informatique, contrôle, audit et recherche de partenaires.",
      en: "Setting up and supporting MC² microbanks and MUFFA: training, accounting and IT support, control, audit and finding partners.",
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
  },
  {
    id: "education",
    image: "field-education",
    title: { fr: "Technologie et éducation", en: "Technology and education" },
    text: {
      fr: "Formation et recherche en ingénierie, management et développement avec le PKFokam Institute of Excellence, et formation des jeunes aux métiers du bois et aux techniques.",
      en: "Training and research in engineering, management and development with the PKFokam Institute of Excellence, and training young people in woodwork and technical trades.",
    },
  },
  {
    id: "social",
    image: "field-social",
    title: { fr: "Action sociale", en: "Social action" },
    text: {
      fr: "Actions sociales en éducation et culture : équipement d'écoles en tables-bancs, foyers communautaires, promotion des activités féminines.",
      en: "Social work in education and culture: desks and benches for schools, community centres and support for women's activities.",
    },
  },
  {
    id: "research",
    image: "field-research",
    title: { fr: "Recherche et conseil", en: "Research and consulting" },
    text: {
      fr: "Études sur la microfinance, la micro-assurance et le développement ; études de faisabilité et d'impact, plans d'affaires et conception de produits financiers.",
      en: "Studies on microfinance, micro-insurance and development; feasibility and impact studies, business plans and financial product design.",
    },
  },
]

export const FLAGSHIP = {
  title: {
    fr: "Les MUFFA, des microbanques créées par et pour les femmes",
    en: "MUFFA: microbanks created by and for women",
  } satisfies Text,
  /** From MUFFA's 2025 calendar (lib/muffa.ts), plus ADAF's role. */
  text: {
    fr: "Les Mutuelles Financières des Femmes Africaines sont des coopératives d'épargne et de crédit créées et gérées par des femmes, selon le principe « une femme, une voix ». Elles offrent aux femmes à faible revenu épargne, crédit, micro-assurance et transfert d'argent, avec un accompagnement : éducation financière, conseil et suivi.",
    en: "The Mutuelles Financières des Femmes Africaines are savings and credit cooperatives created and managed by women, on the principle of “one woman, one vote”. They offer women on low incomes savings, credit, micro-insurance and money transfer, with support: financial education, advice and follow-up.",
  } satisfies Text,
  role: {
    fr: "L'ADAF accompagne leur création, leur gestion et leur contrôle.",
    en: "ADAF supports their creation, management and control.",
  } satisfies Text,
  figures: [
    { value: 148176, label: { fr: "personnes touchées", en: "people reached" } },
    { value: 31820, label: { fr: "membres", en: "members" } },
    { value: 15, label: { fr: "unités dans 5 régions", en: "units in 5 regions" } },
    { value: 21.8, decimals: 1, suffix: { fr: "\u00a0Md", en: "\u00a0bn" }, label: { fr: "FCFA de crédits accordés", en: "FCFA in loans granted" } },
  ] satisfies KeyFigure[],
}
