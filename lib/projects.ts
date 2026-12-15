import type { Locale } from "@/lib/i18n"
import { FLAGSHIP, type KeyFigure } from "@/lib/home-content"
import { MUFFA } from "@/lib/muffa"

type Text = Record<Locale, string>

/**
 * ADAF's project catalogue ("Nos projets"), shaped like a future Strapi
 * "project" collection type. Texts and figures come from ADAF's deck
 * (Présentation ADAF, 31 August 2026) and MUFFA's 2025 calendar; nothing is
 * invented: a field ADAF has not given yet (MITFUND's status and dates) is
 * left empty and not shown. The spec asks for at least 9 projects, filterable
 * by field, region and status: filters come once there are enough projects.
 *
 * Photos are Unsplash or Magnific stock (free licences), kept
 * in public/images/projects/ until ADAF sends field photos. Sources are kept
 * for the record and not shown.
 */

export type ProjectStatus = "ongoing" | "completed"

export interface ProjectPhoto {
  src: string
  alt: Text
  sourceUrl: string
  /**
   * CSS object-position: where to keep the subject when a frame crops the
   * photo (e.g. "25% 30%" for a person left of centre). Defaults to the centre.
   */
  focus?: string
}

export interface Project {
  /** URL segment, the same in every language. */
  slug: string
  name: string
  /** The expanded name, shown under `name`. None for MUFFA, known by its acronym. */
  fullName?: Text
  domain: Text
  status?: ProjectStatus
  period?: Text
  area: Text
  /** One sentence for the catalogue card. */
  summary: Text
  /** Paragraphs of the project page. */
  description: Text[]
  adafRole?: Text
  partners: string[]
  /** Headline figures, shown large. */
  figures: KeyFigure[]
  /** The other figures, by theme. */
  figureGroups?: { title: Text; figures: KeyFigure[] }[]
  figuresSource: Text
  /** First photo is the cover. */
  photos: ProjectPhoto[]
  services?: { financial: Record<Locale, string[]>; nonFinancial: Record<Locale, string[]> }
  motto?: Text
  /** Show the MUFFA agency map. */
  agencyMap?: boolean
}

const UNSPLASH = "https://unsplash.com/photos/"
const MICROFINANCE: Text = { fr: "Microfinance", en: "Microfinance" }

export const PROJECTS: Project[] = [
  {
    slug: "muffa",
    name: "MUFFA",
    domain: MICROFINANCE,
    status: "ongoing",
    period: { fr: "Depuis 1998", en: "Since 1998" },
    area: {
      fr: "Centre, Littoral, Ouest, Sud-Ouest et Sud",
      en: "Centre, Littoral, West, South-West and South regions",
    },
    summary: {
      fr: "Un réseau d'établissements de microfinance créé et géré par des femmes, pour les femmes à faible revenu et du secteur informel.",
      en: "A network of microfinance institutions created and run by women, for women on low incomes and in the informal sector.",
    },
    description: [
      {
        fr: "La MUFFA-Cameroun est un réseau d'établissements de microfinance de 1re catégorie qui offre des services financiers aux femmes à faible revenu et à celles du secteur informel, dans les villes et les zones périurbaines. Née en 1998 à Yaoundé à l'initiative du WINC (Women Investment Club), elle est gérée par les femmes, selon le principe « une femme, une voix ».",
        en: "MUFFA-Cameroun is a network of category 1 microfinance institutions that offers financial services to women on low incomes and in the informal sector, in towns and suburbs. Founded in 1998 in Yaoundé on the initiative of the WINC (Women Investment Club), it is run by women, on the principle of “one woman, one vote”.",
      },
      {
        fr: "Il se compose aujourd'hui d'un organe central, MUFFA-Cameroun, et de 15 unités de base à Yaoundé, Douala, Bafoussam, Buea et Kyé-Ossi.",
        en: "Today it is made up of a central body, MUFFA-Cameroun, and 15 local units in Yaoundé, Douala, Bafoussam, Buea and Kyé-Ossi.",
      },
    ],
    adafRole: {
      fr: "L'ADAF apporte son assistance technique au réseau : formation, assistance comptable et informatique, contrôle, audit, élaboration des procédures et recherche de partenaires, sous le parrainage d'Afriland First Bank. Depuis 2019, la promotion et le développement des MUFFA sont au cœur de son action.",
      en: "ADAF provides the network with technical assistance: training, accounting and IT support, control, audit, drafting procedures and finding partners, with the sponsorship of Afriland First Bank. Since 2019, promoting and developing MUFFA has been at the heart of its work.",
    },
    partners: ["WINC (Women Investment Club)", "Afriland First Bank"],
    // Every MUFFA figure in ADAF's deck (slides 11 and 16): three headline figures, then the rest by theme.
    figures: FLAGSHIP.figures.slice(0, 3),
    figureGroups: [
      {
        title: { fr: "Épargne et crédit", en: "Savings and credit" },
        figures: [
          FLAGSHIP.figures[3],
          { value: 3.7, decimals: 1, suffix: { fr: "\u00a0Md", en: "\u00a0bn" }, label: { fr: "FCFA de dépôts", en: "FCFA in deposits" } },
        ],
      },
      {
        title: { fr: "Repères", en: "Landmarks" },
        figures: [
          { value: 1998, isYear: true, label: { fr: "création, à Yaoundé", en: "founded, in Yaoundé" } },
          { value: 1, label: { fr: "organe faîtier, MUFFA-Cameroun", en: "umbrella body, MUFFA-Cameroun" } },
        ],
      },
    ],
    figuresSource: {
      fr: "Source : ADAF, au 31 décembre 2025. Les 15 unités s'ajoutent à un organe faîtier, MUFFA-Cameroun.",
      en: "Source: ADAF, at 31 December 2025. The 15 units come in addition to an umbrella body, MUFFA-Cameroun.",
    },
    photos: [
      {
        src: "/images/projects/muffa-1.jpg",
        // She stands left of centre: keep her in the tall partner card.
        focus: "25% 30%",
        alt: {
          fr: "Une jeune femme souriante règle un achat avec son téléphone et sa carte bancaire",
          en: "A smiling young woman pays with her phone and bank card",
        },
        sourceUrl: "https://www.magnific.com/free-photo/african-female-happily-shopping-online-using-laptop-smartphone-while-holding-her-credit-card_13902135.htm",
      },
      {
        src: "/images/projects/muffa-2.jpg",
        alt: {
          fr: "Deux femmes travaillent ensemble sur leurs ordinateurs portables",
          en: "Two women working together on their laptops",
        },
        sourceUrl: `${UNSPLASH}bD3DiLuuOPM`,
      },
      {
        src: "/images/projects/muffa-3.jpg",
        alt: {
          fr: "Une jeune femme derrière le comptoir de son commerce",
          en: "A young woman behind the counter of her shop",
        },
        sourceUrl: `${UNSPLASH}g0-VSbPrOnc`,
      },
      {
        src: "/images/projects/muffa-4.jpg",
        alt: {
          fr: "Une couturière sourit à sa machine à coudre, dans son atelier",
          en: "A seamstress smiling at her sewing machine, in her workshop",
        },
        sourceUrl: `${UNSPLASH}RXcYC-z6NY4`,
      },
    ],
    services: { financial: MUFFA.financialServices, nonFinancial: MUFFA.nonFinancialServices },
    motto: MUFFA.motto,
    agencyMap: true,
  },
  {
    slug: "mc2",
    name: "MC²",
    fullName: { fr: "Mutuelles Communautaires de Croissance", en: "Community Growth Mutuals" },
    domain: MICROFINANCE,
    status: "completed",
    period: { fr: "1992 – 2019", en: "1992 – 2019" },
    area: { fr: "Les 10 régions du Cameroun", en: "All 10 regions of Cameroon" },
    summary: {
      fr: "Des mutuelles de développement rural créées et gérées par les populations, dans les 10 régions du Cameroun.",
      en: "Rural development mutuals created and run by local people, in all 10 regions of Cameroon.",
    },
    description: [
      {
        fr: "Les MC² sont des mutuelles de développement rural, créées et gérées par les populations de leur zone d'implantation. La première a vu le jour en 1992. Fin 2019, 125 MC² étaient opérationnelles dans les 10 régions du Cameroun et touchaient près de 3 millions de personnes.",
        en: "MC² are rural development mutuals, created and run by the people of the area where they are set up. The first opened in 1992. At the end of 2019, 125 MC² were operating in all 10 regions of Cameroon and reached nearly 3 million people.",
      },
      {
        fr: "Avec le concours des MC², l'ADAF a aidé les paysans à s'organiser en coopératives de producteurs, et elle a construit les immeubles sièges de plus d'une quarantaine d'entre elles.",
        en: "With the MC², ADAF helped farmers organise into producer cooperatives, and it built the head-office buildings of more than forty of them.",
      },
    ],
    adafRole: {
      fr: "L'ADAF a apporté aux MC² son assistance technique, sous le parrainage d'Afriland First Bank : formation, assistance comptable et informatique, contrôle, audit et élaboration des procédures. Elle a arrêté leur suivi en 2019, à la suite d'une directive de la COBAC, pour se consacrer au réseau MUFFA.",
      en: "ADAF gave the MC² technical assistance, with the sponsorship of Afriland First Bank: training, accounting and IT support, control, audit and drafting procedures. It stopped following them in 2019, after a COBAC directive, to focus on the MUFFA network.",
    },
    partners: ["Afriland First Bank"],
    // Every MC² figure in ADAF's deck (slides 11, 13, 14 and 15): three headline figures, then the rest by theme.
    // Network figures stop at end 2019.
    figures: [
      {
        value: 125,
        label: { fr: "mutuelles opérationnelles, dont 8 MUFFA", en: "mutuals operating, 8 of them MUFFA" },
      },
      { value: 2.9, decimals: 1, suffix: "\u00a0M", label: { fr: "personnes touchées", en: "people reached" } },
      { value: 10, label: { fr: "régions du Cameroun couvertes", en: "regions of Cameroon covered" } },
    ],
    figureGroups: [
      {
        title: { fr: "Membres et épargne", en: "Members and savings" },
        figures: [
          { value: 260855, label: { fr: "membres recensés", en: "members on record" } },
          { value: 36067, label: { fr: "groupes", en: "groups" } },
          { value: 228523, label: { fr: "comptes d'épargne", en: "savings accounts" } },
          { value: 51.65, decimals: 2, suffix: { fr: "\u00a0Md", en: "\u00a0bn" }, label: { fr: "FCFA de dépôts des membres", en: "FCFA in members' deposits" } },
        ],
      },
      {
        title: { fr: "Crédit", en: "Credit" },
        figures: [
          {
            value: 252.98,
            decimals: 2,
            suffix: { fr: "\u00a0Md", en: "\u00a0bn" },
            label: { fr: "FCFA de crédits octroyés (cumul)", en: "FCFA in loans granted (cumulative)" },
          },
          { value: 21.02, decimals: 2, suffix: { fr: "\u00a0Md", en: "\u00a0bn" }, label: { fr: "FCFA d'encours de crédits", en: "FCFA in outstanding loans" } },
        ],
      },
      {
        title: { fr: "Sur le terrain", en: "On the ground" },
        figures: [
          { value: 1992, isYear: true, label: { fr: "ouverture de la première MC²", en: "first MC² opened" } },
          { value: 40, suffix: "+", label: { fr: "immeubles sièges de MC² construits", en: "MC² head office buildings built" } },
          { value: 10, suffix: "+", label: { fr: "coopératives de producteurs créées", en: "producer cooperatives set up" } },
        ],
      },
    ],
    figuresSource: {
      fr: "Source : ADAF. Chiffres du réseau à fin 2019, quand l'ADAF a arrêté le suivi des MC².",
      en: "Source: ADAF. Network figures at end 2019, when ADAF stopped following the MC².",
    },
    photos: [
      {
        src: "/images/projects/mc2-1.jpg",
        alt: {
          fr: "Un conseiller reçoit une cliente à son bureau",
          en: "An adviser meets a client at his desk",
        },
        sourceUrl: "https://www.magnific.com/free-photo/business-executives-interacting-with-each-other_8405418.htm",
      },
      {
        src: "/images/projects/mc2-2.jpg",
        alt: {
          fr: "Une poignée de main entre un conseiller et un client après la signature d'un contrat",
          en: "An adviser and a client shake hands after signing an agreement",
        },
        sourceUrl: "https://www.magnific.com/free-photo/banker-advisor-shaking-hands-with-his-senior-client-after-signing-pension-plan_258661791.htm",
      },
      {
        src: "/images/projects/mc2-3.jpg",
        alt: { fr: "Des paysans plantent ensemble", en: "Farmers planting together" },
        sourceUrl: `${UNSPLASH}2INKkSrEmc8`,
      },
      {
        src: "/images/projects/mc2-4.jpg",
        alt: { fr: "Un homme porte un régime de plantains", en: "A man carrying a bunch of plantains" },
        sourceUrl: `${UNSPLASH}50yq68B-bqU`,
      },
    ],
  },
  {
    slug: "mitfund",
    name: "MITFUND",
    fullName: { fr: "Microtrust Fund", en: "Microtrust Fund" },
    domain: MICROFINANCE,
    area: { fr: "Cameroun", en: "Cameroon" },
    summary: {
      fr: "Un fonds de capital-risque pour les microprojets et les institutions de microfinance, créé par l'ADAF et ses partenaires.",
      en: "A venture capital fund for micro-projects and microfinance institutions, created by ADAF and its partners.",
    },
    description: [
      {
        fr: "Le Microtrust Fund (MITFUND) est un fonds de capital-risque destiné aux microprojets et aux institutions de microfinance, créé par l'ADAF et ses partenaires. Grâce à ce fonds, plus de 500 microentreprises ont été accompagnées, pour un financement de plus de 1,5 milliard FCFA.",
        en: "The Microtrust Fund (MITFUND) is a venture capital fund for micro-projects and microfinance institutions, created by ADAF and its partners. Through this fund, more than 500 micro-enterprises have been supported, with over 1.5 billion FCFA in financing.",
      },
    ],
    partners: [],
    figures: [
      { value: 500, suffix: "+", label: { fr: "microentreprises accompagnées", en: "micro-enterprises supported" } },
      {
        value: 1.5,
        decimals: 1,
        suffix: { fr: " Md+", en: " bn+" },
        label: { fr: "FCFA de financement", en: "FCFA in financing" },
      },
    ],
    // ADAF's deck (slide 12) gives these two figures only.
    figuresSource: { fr: "Source : ADAF.", en: "Source: ADAF." },
    photos: [
      {
        src: "/images/projects/mitfund-1.jpg",
        alt: {
          fr: "Un commerçant dans sa boutique de vêtements et d'artisanat",
          en: "A shopkeeper in his clothing and crafts shop",
        },
        sourceUrl: `${UNSPLASH}P1I-0jnT3cE`,
      },
      {
        src: "/images/projects/mitfund-2.jpg",
        alt: {
          fr: "Une jeune entrepreneure à son bureau, téléphone en main",
          en: "A young entrepreneur at her desk, phone in hand",
        },
        sourceUrl: `${UNSPLASH}KoPq2yXjhAs`,
      },
      {
        src: "/images/projects/mitfund-3.jpg",
        alt: { fr: "Un atelier de couture", en: "A sewing workshop" },
        sourceUrl: `${UNSPLASH}aH1uiH-Ht_w`,
      },
    ],
  },
]

export function projectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}
