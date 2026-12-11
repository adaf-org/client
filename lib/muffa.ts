import type { Locale } from "@/lib/i18n"

/**
 * MUFFA (Mutuelles Financières des Femmes Africaines), ADAF's flagship
 * network. Source: MUFFA's 2025 desk calendar (Coop-CA MUFFA Yaoundé
 * Nkomkana, sponsored by Afriland First Bank), bilingual FR/EN, received
 * 2026-12-11. Figures stay in lib/home-content.ts (ADAF's deck).
 *
 * The calendar's website, muffacameroun.com, did not resolve on 2026-12-11:
 * do not link it until it does.
 */

type Text = Record<Locale, string>

export const MUFFA = {
  name: { fr: "Mutuelle Financière des Femmes Africaines", en: "African Women Saving and Credit Cooperative" },
  /** Who they are (calendar, "Qu'est-ce que la MUFFA ?"), shortened. */
  about: {
    fr: "Un réseau d'établissements de microfinance de première catégorie qui aide les femmes à faible revenu des zones urbaines et périurbaines à créer de la richesse, grâce à des services financiers adaptés à leurs besoins.",
    en: "A network of category 1 microfinance institutions that helps low-income women in urban and suburban areas create wealth, through financial services adapted to their needs.",
  } satisfies Text,
  /** Origin and governance. */
  origin: {
    fr: "Née de l'initiative d'un club d'investissement de femmes, le WINC (Women Investment Club), la MUFFA est une coopérative créée et gérée par des femmes, selon le principe « une femme, une voix ».",
    en: "Born from a women's investment club, the WINC (Women Investment Club), MUFFA is a cooperative created and managed by women, on the principle of “one woman, one vote”.",
  } satisfies Text,
  vision: {
    fr: "Des femmes épanouies qui contribuent au bien-être social et économique de leur famille, de leur communauté et au développement de leur pays.",
    en: "Fulfilled women who contribute to the social and economic well-being of their family, their community and the development of their country.",
  } satisfies Text,
  mission: {
    fr: "Offrir aux femmes des services financiers adaptés à leurs aspirations, pour promouvoir l'entrepreneuriat féminin et lutter contre la pauvreté et le chômage des femmes.",
    en: "Offer women financial services in line with their aspirations, to promote female entrepreneurship and fight poverty and unemployment among women.",
  } satisfies Text,
  values: {
    fr: ["Solidarité", "Intégrité", "Engagement", "Équité"],
    en: ["Solidarity", "Integrity", "Commitment", "Equity"],
  } satisfies Record<Locale, string[]>,
  motto: { fr: "Le bien-être de la famille par la femme", en: "Family welfare through women" } satisfies Text,
  financialServices: {
    fr: [
      "Épargne et crédit",
      "Collecte journalière",
      "Micro-assurance",
      "Virements, transferts de pensions et de salaires",
      "Transfert d'argent et mobile money",
      "Change et remise de chèques",
      "Banque digitale et paiement de factures",
    ],
    en: [
      "Savings and credit",
      "Daily collection",
      "Micro-insurance",
      "Transfers of pensions and wages",
      "Money transfer and mobile money",
      "Currency exchange and cheque remittance",
      "Digital banking and bill payment",
    ],
  } satisfies Record<Locale, string[]>,
  nonFinancialServices: {
    fr: ["Appui-conseil aux mutualistes", "Éducation financière", "Encadrement", "Suivi comptable"],
    en: ["Support and advice to members", "Financial education", "Mentoring", "Account monitoring"],
  } satisfies Record<Locale, string[]>,
  /** Regulatory status of the Yaoundé Nkomkana cooperative (calendar header). */
  licence:
    "Établissement de microfinance de 1re catégorie (règlement n° 01/17/CEMAC/UMAC/COBAC du 27 septembre 2017), agrément n° 00189/MINFI du 8 mai 2002",
  union: "MUFFA Cameroun Union",
}

export interface MuffaBranch {
  name: string
  city: string
  /** "Siège" for a cooperative's head office, "Guichet" for a branch. */
  kind: "siege" | "guichet"
  address: string
  phones: string[]
  email: string
}

/**
 * The network as printed on the calendar: 7 cooperatives and 8 branches, 15
 * units in 5 regions (Centre, Littoral, West, South-West, South), which
 * matches the deck's "15 units in 5 regions". Transcribed from
 * photos of the calendar: NOT YET CHECKED. Have MUFFA confirm every number and
 * address before any of this goes on the site.
 */
export const MUFFA_NETWORK_UNVERIFIED: MuffaBranch[] = [
  // Yaoundé Nkomkana
  {
    name: "Coop-CA MUFFA Yaoundé Nkomkana",
    city: "Yaoundé",
    kind: "siege",
    address: "Nkomkana, face station Total",
    phones: ["+237 699 50 57 19"],
    email: "muffa_nkomkana@yahoo.fr",
  },
  {
    name: "Guichet d'Emana",
    city: "Yaoundé",
    kind: "guichet",
    address: "Après Tradex Emana",
    phones: ["+237 680 19 43 76", "+237 658 49 69 13"],
    email: "muffaemana@yahoo.com",
  },
  {
    name: "Guichet de Mokolo",
    city: "Yaoundé",
    kind: "guichet",
    address: "Descente Mokolo Elobi (Dubaï Market)",
    phones: ["+237 658 03 54 51", "+237 699 50 57 19"],
    email: "muffamokolo@gmail.com",
  },
  {
    name: "Angounda Finance Coop-CA",
    city: "Yaoundé",
    kind: "siege",
    address: "Après l'entrée du Lycée de Nkoabang",
    phones: ["+237 656 05 55 35", "+237 695 74 06 95"],
    email: "muffaangoundafinance@gmail.com",
  },
  // Yaoundé Biyem-Assi
  {
    name: "Coop-CA MUFFA Yaoundé Biyem-Assi",
    city: "Yaoundé",
    kind: "siege",
    address: "À côté de Camtel",
    phones: ["+237 699 73 48 50", "+237 675 85 99 10"],
    email: "biyemassi@yahoo.com",
  },
  {
    name: "Guichet Emombo",
    city: "Yaoundé",
    kind: "guichet",
    address: "Nouvelle route Mimboman Madison",
    phones: ["+237 670 89 93 21", "+237 691 74 39 95"],
    email: "muffaemombo@yahoo.fr",
  },
  {
    name: "Guichet Ahala",
    city: "Yaoundé",
    kind: "guichet",
    address: "Rond-point Ahala, face Tradex",
    phones: ["+237 671 19 05 10"],
    email: "muffaahala@gmail.com",
  },
  // Douala
  {
    name: "MUFFA Douala Coop-CA",
    city: "Douala",
    kind: "siege",
    address: "Bali, à côté de la station MRS",
    phones: ["+237 699 13 44 41", "+237 672 42 72 15"],
    email: "muffadouala@yahoo.fr",
  },
  // The calendar also prints "+237 697 1 57 65": only 8 digits (Cameroonian
  // numbers have 9), a misprint. Left out until MUFFA gives the right number.
  {
    name: "Guichet Bonamoussadi",
    city: "Douala",
    kind: "guichet",
    address: "Maetur Bonamoussadi, face Quiffeurou",
    phones: ["+237 691 74 39 28"],
    email: "muffabonamoussadi@yahoo.fr",
  },
  {
    name: "Guichet Yassa",
    city: "Douala",
    kind: "guichet",
    address: "Marché Yassa (rue Yactika)",
    phones: ["+237 697 57 33 26", "+237 699 13 44 41", "+237 691 74 39 28"],
    email: "muffayassa@gmail.com",
  },
  {
    name: "Guichet Bonabéri",
    city: "Douala",
    kind: "guichet",
    address: "Ancienne route, face Tropicana",
    phones: ["+237 691 74 39 28"],
    email: "muffabonaberie@yahoo.fr",
  },
  // West, South-West, South
  {
    name: "MUFFA Bafoussam Coop-CA",
    city: "Bafoussam",
    kind: "siege",
    address: "Marché A, face station Total, rond-point BIAO",
    phones: ["+237 233 44 44 57", "+237 699 50 56 77"],
    email: "muffabafoussam@yahoo.fr",
  },
  {
    name: "Guichet Kamkop",
    city: "Bafoussam",
    kind: "guichet",
    address: "Face Total Kamkop",
    phones: ["+237 699 74 83 43", "+237 675 72 72 38"],
    email: "muffakamkop@yahoo.com",
  },
  {
    name: "MUFFA Buea",
    city: "Buea",
    kind: "siege",
    address: "Mile 17, face Car Wash",
    phones: ["+237 673 16 30 00", "+237 698 08 60 79"],
    email: "muffabuea@yahoo.com",
  },
  {
    name: "MUFFA MC² Kyé-Ossi",
    city: "Kyé-Ossi",
    kind: "siege",
    address: "Entrée Direction des Douanes",
    phones: ["+237 696 91 96 18", "+237 679 99 16 28", "+237 677 51 95 22"],
    email: "kyeossimc2@yahoo.com",
  },
]
