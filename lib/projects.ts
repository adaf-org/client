import type { Locale } from "@/lib/i18n"
import { FLAGSHIP, type KeyFigure } from "@/lib/home-content"
import { MUFFA } from "@/lib/muffa"

type Text = Record<Locale, string>

/**
 * ADAF's project catalogue ("Nos projets"), shaped like a future Strapi
 * "project" collection type. Texts and figures come from ADAF's deck
 * (Présentation ADAF, 31 August 2026), MUFFA's 2025 calendar and ADAF's magazine
 * Le Défi du Pauvre (n° 22, September 2015: GATSBY at MUFFA and the tax
 * workshops; n° 28, August 2017, n° 29, October 2017, and n° 31, July 2018:
 * PAD-MC²/MUFFA, FEBO, the MC² network at end 2016, the ADENSO agropole and
 * staff training); nothing is
 * invented: a field ADAF has not given yet (MITFUND's status and dates) is
 * left empty and not shown. The spec asks for at least 9 projects, filterable
 * by field, region and status: filters come once there are enough projects.
 *
 * Photos are Unsplash or Magnific stock (free licences), kept
 * in public/images/projects/ until ADAF sends field photos, and a few photos
 * scanned from the magazine. Sources are kept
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
  /** The name shown as the title: one for both languages (an acronym) or one per language. */
  name: string | Text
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
/** Photos taken from ADAF's printed magazine. */
const MAGAZINE_22 = "ADAF, Le Défi du Pauvre n° 22 (September 2015)"
const MAGAZINE_28 = "ADAF, Le Défi du Pauvre n° 28 (August 2017)"
const MAGAZINE_29 = "ADAF, Le Défi du Pauvre n° 29 (October 2017)"
const MAGAZINE_31 = "ADAF, Le Défi du Pauvre n° 31 (July 2018)"
/** Photo under the title of the Nos projets page, shown nowhere else. */
export const PROJECTS_HEADER_PHOTO: ProjectPhoto = {
  src: "/images/projects/header.jpg",
  alt: {
    fr: "Un marché en plein air animé, avec ses étals de légumes sous de grands parasols",
    en: "A busy open-air market, with vegetable stalls under large umbrellas",
  },
  sourceUrl: `${UNSPLASH}-OAYEZu641U`,
}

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
        fr: "La MUFFA-Cameroun est un réseau d'établissements de microfinance de 1re catégorie qui offre des services financiers aux femmes à faible revenu et à celles du secteur informel, dans les villes et les zones périurbaines. Née en 1998 à Yaoundé à l'initiative du WINC (Women Investment Club), elle est gérée par des femmes, selon le principe « une femme, une voix ».",
        en: "MUFFA-Cameroun is a network of category 1 microfinance institutions that offers financial services to women on low incomes and in the informal sector, in towns and suburbs. Founded in 1998 in Yaoundé on the initiative of the WINC (Women Investment Club), it is run by women, on the principle of “one woman, one vote”.",
      },
      {
        fr: "Elle se compose aujourd'hui d'un organe central, MUFFA-Cameroun, et de 15 unités de base à Yaoundé, Douala, Bafoussam, Buea et Kyé-Ossi.",
        en: "Today it is made up of a central body, MUFFA-Cameroun, and 15 local units in Yaoundé, Douala, Bafoussam, Buea and Kyé-Ossi.",
      },
      {
        fr: "Le 31 juillet 2015, la Cameroon Gatsby Foundation (CGF) a transféré à la MUFFA-Cameroun son portefeuille de crédit et une partie de ses biens, sous forme de subventions en fonds propres. Ses clientes, surtout des groupes et des associations de femmes en zone rurale, sont devenues membres de la MUFFA. La CGF s'est aussi engagée à aider à financer trois centres GATSBY pour les femmes, à Kumba, Bamenda et Dschang, et à aménager l'immeuble de la MUFFA à Buea : des lieux pour les services financiers, l'exposition des produits des membres et la formation.",
        en: "On 31 July 2015, the Cameroon Gatsby Foundation (CGF) transferred its credit portfolio and some of its assets to MUFFA-Cameroun, as grants to its own funds. Its clients, mostly women's groups and associations in rural areas, became MUFFA members. CGF also undertook to help fund three GATSBY Women Centers, in Kumba, Bamenda and Dschang, and to fit out MUFFA's building in Buea: places for financial services, for showing members' products and for training.",
      },
    ],
    adafRole: {
      fr: "ADAF apporte son assistance technique au réseau : formation, assistance comptable et informatique, contrôle, audit, élaboration des procédures et recherche de partenaires, sous le parrainage d'Afriland First Bank. En 2015, la CGF l'a désignée pour superviser le projet GATSBY au sein de la MUFFA. Depuis 2019, la promotion et le développement des MUFFA sont au cœur de son action.",
      en: "ADAF provides the network with technical assistance: training, accounting and IT support, control, audit, drafting procedures and finding partners, with the sponsorship of Afriland First Bank. In 2015, CGF appointed it to supervise the GATSBY project within MUFFA. Since 2019, promoting and developing MUFFA has been at the heart of its work.",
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
        alt: { fr: "Une commerçante à son étal de tomates", en: "A trader at her tomato stall" },
        sourceUrl: `${UNSPLASH}zlZnNIS7eDk`,
      },
      {
        src: "/images/projects/muffa-2.jpg",
        alt: { fr: "Des femmes au marché", en: "Women at the market" },
        sourceUrl: `${UNSPLASH}Sn04BHfa2AY`,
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
        alt: { fr: "Une couturière à sa machine à coudre", en: "A seamstress at her sewing machine" },
        sourceUrl: `${UNSPLASH}2gXFPxAvrIw`,
      },
    ],
    services: { financial: MUFFA.financialServices, nonFinancial: MUFFA.nonFinancialServices },
    motto: MUFFA.motto,
    agencyMap: true,
  },
  {
    slug: "mc2",
    name: "MC²",
    fullName: { fr: "Grenier de la communauté", en: "Community Granary" },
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
        fr: "Avec le concours des MC², ADAF a aidé les paysans à s'organiser en coopératives de producteurs, et elle a construit les immeubles sièges de plus d'une quarantaine d'entre elles.",
        en: "With the MC², ADAF helped farmers organise into producer cooperatives, and it built the head-office buildings of more than forty of them.",
      },
      {
        fr: "Fin 2016, le réseau comptait 116 MC² (110 un an plus tôt), présentes dans les 10 régions et dans 39 des 58 départements du pays. Elles touchaient 1 227 155 personnes, avec 227 859 membres individuels et 31 228 groupes. Depuis 1992, elles avaient accordé 364 337 crédits, pour 187,2 milliards FCFA, et 81,7 % de ces prêts étaient inférieurs à 500 000 FCFA. Leurs dépôts atteignaient 44,2 milliards FCFA. Le modèle a aussi essaimé hors du Cameroun : 49 unités en activité, 41 en Guinée et 8 au Liberia, et 54 projets en Guinée, au Liberia, en RD Congo et en Zambie.",
        en: "At the end of 2016, the network had 116 MC² (110 a year earlier), in all 10 regions and in 39 of the country's 58 divisions. They reached 1,227,155 people, with 227,859 individual members and 31,228 groups. Since 1992, they had granted 364,337 loans, for 187.2 billion FCFA, and 81.7% of those loans were under 500,000 FCFA. Their deposits came to 44.2 billion FCFA. The model has also spread beyond Cameroon: 49 units at work, 41 in Guinea and 8 in Liberia, and 54 projects in Guinea, Liberia, DR Congo and Zambia.",
      },
    ],
    adafRole: {
      fr: "ADAF a apporté aux MC² son assistance technique, sous le parrainage d'Afriland First Bank : formation, assistance comptable et informatique, contrôle, audit et élaboration des procédures. À partir de 2009, elle a aussi noté chaque année les performances de chaque MC² dans cinq domaines : gouvernance, viabilité financière, qualité du portefeuille, respect des normes prudentielles de la COBAC et performance sociale. Elle a arrêté leur suivi en 2019, à la suite d'une directive de la COBAC, pour se consacrer au réseau MUFFA.",
      en: "ADAF gave the MC² technical assistance, with the sponsorship of Afriland First Bank: training, accounting and IT support, control, audit and drafting procedures. From 2009, it also rated each MC²'s performance every year in five areas: governance, financial viability, portfolio quality, compliance with COBAC prudential standards and social performance. It stopped following them in 2019, after a COBAC directive, to focus on the MUFFA network.",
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
      {
        title: { fr: "Fin 2016", en: "End 2016" },
        figures: [
          { value: 116, label: { fr: "MC² en activité au Cameroun", en: "MC² at work in Cameroon" } },
          { value: 1.23, decimals: 2, suffix: "\u00a0M", label: { fr: "personnes touchées", en: "people reached" } },
          {
            value: 187.2,
            decimals: 1,
            suffix: { fr: "\u00a0Md", en: "\u00a0bn" },
            label: { fr: "FCFA de crédits octroyés depuis 1992", en: "FCFA in loans granted since 1992" },
          },
          { value: 49, label: { fr: "unités en Guinée et au Liberia", en: "units in Guinea and Liberia" } },
        ],
      },
    ],
    figuresSource: {
      fr: "Source : ADAF. Chiffres du réseau à fin 2019, quand ADAF a arrêté le suivi des MC² ; chiffres à fin 2016 : Le Défi du Pauvre n° 29, le magazine d'ADAF (octobre 2017).",
      en: "Source: ADAF. Network figures at end 2019, when ADAF stopped following the MC²; figures at end 2016: Le Défi du Pauvre no. 29, ADAF's magazine (October 2017).",
    },
    photos: [
      {
        src: "/images/projects/mc2-1.jpg",
        alt: { fr: "Une paysanne au travail dans son champ", en: "A farmer at work in her field" },
        sourceUrl: `${UNSPLASH}QYcSeY7vuZM`,
      },
      {
        src: "/images/projects/mc2-2.jpg",
        alt: { fr: "Un agriculteur dans son champ", en: "A farmer in his field" },
        sourceUrl: `${UNSPLASH}1AoGjqdyDLU`,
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
      {
        src: "/images/projects/mc2-5.jpg",
        alt: {
          fr: "Le siège de la MC² de Loum, inauguré en juillet 2017",
          en: "The Loum MC² head office, opened in July 2017",
        },
        sourceUrl: MAGAZINE_29,
      },
    ],
  },
  {
    slug: "pad-mc2-muffa",
    name: "PAD-MC²/MUFFA",
    fullName: {
      fr: "Projet d'appui aux établissements de microfinance de développement MC² et MUFFA",
      en: "Support project for the MC² and MUFFA development microfinance institutions",
    },
    domain: MICROFINANCE,
    period: { fr: "Lancé en 2006", en: "Launched in 2006" },
    area: { fr: "Les 10 régions du Cameroun", en: "All 10 regions of Cameroon" },
    summary: {
      fr: "Un projet du MINADER, conçu par ADAF, qui finance par les MC² et les MUFFA les activités agropastorales des producteurs.",
      en: "A MINADER project, designed by ADAF, that funds producers' farming and livestock work through the MC² and MUFFA.",
    },
    description: [
      {
        fr: "Le PAD-MC²/MUFFA est un projet du ministère de l'Agriculture et du Développement rural (MINADER), lancé en mars 2006. Il a été financé par les ressources de l'initiative PPTE (pays pauvres très endettés) de 2006 à 2010, puis par le budget d'investissement public du MINADER à partir de 2011.",
        en: "PAD-MC²/MUFFA is a project of the Ministry of Agriculture and Rural Development (MINADER), launched in March 2006. It was funded from the HIPC (Heavily Indebted Poor Countries) initiative from 2006 to 2010, then from MINADER's public investment budget from 2011.",
      },
      {
        fr: "Le projet subventionne les MC² et les MUFFA pour qu'elles prêtent aux producteurs, à des taux de 8 à 12 % par an. Chaque crédit remboursé finance un nouveau crédit. Il forme aussi leurs élus et leurs agents, et les équipe : motos, ordinateurs, coffres-forts et groupes électrogènes.",
        en: "The project gives grants to the MC² and MUFFA so they can lend to producers, at 8 to 12% a year. Each loan repaid funds a new one. It also trains their elected officials and staff, and equips them: motorbikes, computers, safes and generators.",
      },
      {
        fr: "En 2018, le projet avait alloué 4,2 milliards FCFA, dont 2,3 milliards de subventions en capital à 106 MC² et MUFFA pour financer des crédits agropastoraux ; le reste est allé aux équipements informatiques et aux motos du suivi sur le terrain. Une nouvelle MC², comme celle de Nkolmetet ouverte en février 2018, reçoit avant même son ouverture un équipement informatique complet, un coffre-fort et la formation de son personnel. Si elle est bien gérée, elle obtient ensuite une ligne de crédit pour prêter aux petits producteurs : plusieurs MC² ont déjà reçu chacune 25 millions FCFA.",
        en: "By 2018, the project had allocated 4.2 billion FCFA, including 2.3 billion in capital grants to 106 MC² and MUFFA to fund farm and livestock loans; the rest went to computer equipment and to motorbikes for field follow-up. A new MC², such as the one in Nkolmetet that opened in February 2018, gets full computer equipment, a safe and training for its staff before it even opens. If it is well run, it then gets a credit line to lend to small producers: several MC² have already received 25 million FCFA each.",
      },
    ],
    adafRole: {
      fr: "ADAF a conçu le projet et l'a soumis au gouvernement par le MINADER en 2003 ; il a été déclaré éligible au financement PPTE en octobre 2004. La cellule de gestion du projet est logée à ADAF, qui apporte l'assistance technique sur le terrain.",
      en: "ADAF designed the project and submitted it to the government through MINADER in 2003; it was declared eligible for HIPC funding in October 2004. The project's management unit is housed at ADAF, which provides technical assistance on the ground.",
    },
    partners: ["MINADER"],
    figures: [
      {
        value: 47698,
        label: { fr: "producteurs financés, dont 52 % de femmes", en: "producers financed, 52% of them women" },
      },
      {
        value: 9.11,
        decimals: 2,
        suffix: { fr: "\u00a0Md", en: "\u00a0bn" },
        label: { fr: "FCFA de crédits accordés, par effet revolving", en: "FCFA in loans granted, as repayments are lent again" },
      },
      { value: 106, label: { fr: "MC² et MUFFA subventionnées", en: "MC² and MUFFA given grants" } },
    ],
    figureGroups: [
      {
        title: { fr: "Financement", en: "Funding" },
        figures: [
          { value: 4.2, decimals: 1, suffix: { fr: "\u00a0Md", en: "\u00a0bn" }, label: { fr: "FCFA alloués au projet (2018)", en: "FCFA allocated to the project (2018)" } },
          {
            value: 2.3,
            decimals: 1,
            suffix: { fr: "\u00a0Md", en: "\u00a0bn" },
            label: { fr: "FCFA de subventions en capital aux MC² et MUFFA (2018)", en: "FCFA in capital grants to the MC² and MUFFA (2018)" },
          },
          {
            value: 25,
            suffix: "\u00a0M",
            label: { fr: "FCFA : la ligne de crédit déjà reçue par plusieurs MC²", en: "FCFA: the credit line several MC² have already received" },
          },
          {
            value: 31.62,
            decimals: 2,
            suffix: { fr: "\u00a0Md", en: "\u00a0bn" },
            label: { fr: "FCFA de crédit agropastoral fin 2016, contre 2,51 Md au départ", en: "FCFA in farm and livestock credit at end 2016, up from 2.51 bn" },
          },
        ],
      },
      {
        title: { fr: "Le réseau", en: "The network" },
        figures: [
          { value: 59, label: { fr: "nouvelles MC² créées", en: "new MC² set up" } },
          { value: 116, label: { fr: "guichets, contre 61 au départ", en: "branches, up from 61" } },
          { value: 222050, label: { fr: "membres, dont 29 % de femmes", en: "members, 29% of them women" } },
          { value: 1227155, label: { fr: "personnes touchées", en: "people reached" } },
        ],
      },
      {
        title: { fr: "Formation et équipement", en: "Training and equipment" },
        figures: [
          { value: 888, label: { fr: "élus et agents formés", en: "elected officials and staff trained" } },
          { value: 70, label: { fr: "motos", en: "motorbikes" } },
          { value: 169, label: { fr: "ordinateurs", en: "computers" } },
          { value: 28, label: { fr: "coffres-forts", en: "safes" } },
          { value: 16, label: { fr: "groupes électrogènes", en: "generators" } },
        ],
      },
    ],
    figuresSource: {
      fr: "Source : Le Défi du Pauvre, le magazine d'ADAF : n° 28 (août 2017) pour les chiffres au 31 décembre 2016, n° 31 (juillet 2018) pour le financement en 2018.",
      en: "Source: Le Défi du Pauvre, ADAF's magazine: no. 28 (August 2017) for the figures at 31 December 2016, no. 31 (July 2018) for the 2018 funding.",
    },
    photos: [
      {
        src: "/images/projects/pad-mc2-muffa-field.jpg",
        alt: { fr: "Un agriculteur sème dans un champ fraîchement labouré", en: "A farmer sowing in a freshly ploughed field" },
        sourceUrl: `${UNSPLASH}uPbatdSi7YQ`,
      },
      {
        src: "/images/projects/pad-mc2-muffa-1.jpg",
        alt: { fr: "Une pépinière de jeunes palmiers à huile en sachets", en: "A nursery of young oil palms in bags" },
        sourceUrl: MAGAZINE_28,
      },
      {
        src: "/images/projects/pad-mc2-muffa-2.jpg",
        alt: { fr: "La remise de motos à une MC²", en: "Motorbikes being handed over to an MC²" },
        sourceUrl: MAGAZINE_28,
      },
      {
        src: "/images/projects/pad-mc2-muffa-3.jpg",
        alt: { fr: "Des bovins à l'abreuvoir", en: "Cattle at a water trough" },
        sourceUrl: MAGAZINE_28,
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
      fr: "Un fonds de capital-risque pour les microprojets et les institutions de microfinance, créé par ADAF et ses partenaires.",
      en: "A venture capital fund for micro-projects and microfinance institutions, created by ADAF and its partners.",
    },
    description: [
      {
        fr: "Le Microtrust Fund (MITFUND) est un fonds de capital-risque destiné aux microprojets et aux institutions de microfinance, créé par ADAF et ses partenaires. Grâce à ce fonds, plus de 500 microentreprises ont été accompagnées, pour un financement de plus de 1,5 milliard FCFA.",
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
        alt: { fr: "Une artisane tresse un panier", en: "A craftswoman weaving a basket" },
        sourceUrl: `${UNSPLASH}M-MzUrjQjtY`,
      },
      {
        src: "/images/projects/mitfund-3.jpg",
        alt: { fr: "Un atelier de couture", en: "A sewing workshop" },
        sourceUrl: `${UNSPLASH}aH1uiH-Ht_w`,
      },
    ],
  },
  {
    slug: "febo",
    name: "FEBO",
    fullName: { fr: "Ferme École de Boukué", en: "Boukué Farm School" },
    domain: { fr: "Agriculture", en: "Agriculture" },
    period: { fr: "Depuis 1994", en: "Since 1994" },
    area: { fr: "Baham, région de l'Ouest", en: "Baham, West region" },
    summary: {
      fr: "La ferme école d'ADAF à Baham : elle forme les producteurs à l'agriculture et à l'élevage, et accueille des recherches sur l'igname.",
      en: "ADAF's farm school in Baham: it trains producers in farming and livestock, and hosts research on yams.",
    },
    description: [
      {
        fr: "Créée par ADAF en 1994 à Baham, dans la région de l'Ouest, la Ferme École de Boukué (FEBO) est agréée depuis le 14 mars 2012 par le MINEFOP (arrêté n° 021) comme centre privé de formation professionnelle aux métiers de l'agriculture et de l'élevage. Elle reçoit l'appui du MINADER.",
        en: "Founded by ADAF in 1994 in Baham, in the West region, the Boukué Farm School (FEBO) has been approved by MINEFOP since 14 March 2012 (order no. 021) as a private vocational training centre for farming and livestock. It receives support from MINADER.",
      },
      {
        fr: "Elle forme les membres des MC² et des MUFFA et les organisations de producteurs aux productions animales, aux productions végétales et à la gestion des exploitations. Elle produit aussi, et accueille des travaux de recherche.",
        en: "It trains members of the MC² and MUFFA and producer organisations in livestock, crop production and farm management. It also produces, and hosts research work.",
      },
      {
        fr: "Depuis 2013, des chercheurs de l'Université de Yaoundé I y mènent un projet de recherche sur l'igname. Ils ont trouvé des variétés qui ne durcissent pas après plus d'un mois de conservation, décrit la biologie florale de l'igname, établi le poids idéal du semenceau (300 g) et obtenu des hybrides. Avec l'IRAD, ils ont formé plus de 100 paysans à la technique du minisett.",
        en: "Since 2013, researchers from the University of Yaoundé I have run a research project on yams there. They found varieties that do not harden after more than a month in storage, described the yam's floral biology, set the best weight for a seed piece (300 g) and obtained hybrids. With IRAD, they trained more than 100 farmers in the minisett technique.",
      },
      {
        fr: "Le 15 juin 2017, ce projet a reçu le 1er prix « Recherche appliquée et innovations technologiques » des PKFokam Awards, doté de 10 millions FCFA.",
        en: "On 15 June 2017, the project won first prize for “Applied research and technological innovation” at the PKFokam Awards, worth 10 million FCFA.",
      },
    ],
    adafRole: {
      fr: "ADAF a créé la ferme école en 1994. Elle finance le projet de recherche sur l'igname depuis 2014.",
      en: "ADAF founded the farm school in 1994. It has funded the yam research project since 2014.",
    },
    partners: ["MINEFOP", "MINADER", "Université de Yaoundé I", "IRAD"],
    figures: [
      { value: 100, suffix: "+", label: { fr: "paysans formés au minisett", en: "farmers trained in minisett" } },
      { value: 4, label: { fr: "articles scientifiques sur l'igname", en: "scientific papers on yams" } },
      {
        value: 10,
        suffix: "\u00a0M",
        label: { fr: "FCFA du 1er prix des PKFokam Awards 2017", en: "FCFA, first prize at the 2017 PKFokam Awards" },
      },
    ],
    figureGroups: [
      {
        title: { fr: "Repères", en: "Landmarks" },
        figures: [
          { value: 1994, isYear: true, label: { fr: "création, à Baham", en: "founded, in Baham" } },
          { value: 2012, isYear: true, label: { fr: "agrément du MINEFOP", en: "MINEFOP approval" } },
          { value: 2013, isYear: true, label: { fr: "début de la recherche sur l'igname", en: "yam research begins" } },
        ],
      },
    ],
    figuresSource: {
      fr: "Source : Le Défi du Pauvre n° 28, le magazine d'ADAF (août 2017).",
      en: "Source: Le Défi du Pauvre no. 28, ADAF's magazine (August 2017).",
    },
    photos: [
      {
        src: "/images/projects/febo-field.jpg",
        alt: { fr: "Une agricultrice tient une gerbe de céréales dans son champ", en: "A farmer holding a sheaf of grain in her field" },
        sourceUrl: `${UNSPLASH}o6AbkTZtyOw`,
      },
      {
        src: "/images/projects/febo-1.jpg",
        alt: { fr: "Un formateur s'adresse à des producteurs pendant une formation", en: "A trainer speaking to producers during a training session" },
        sourceUrl: MAGAZINE_28,
      },
      {
        src: "/images/projects/febo-2.jpg",
        alt: { fr: "Les participants d'une formation, en photo de groupe", en: "Training participants in a group photo" },
        sourceUrl: MAGAZINE_28,
      },
      {
        src: "/images/projects/febo-3.jpg",
        alt: { fr: "Des ignames fraîchement récoltées", en: "Freshly harvested yams" },
        sourceUrl: `${UNSPLASH}7QretYqRElE`,
      },
      {
        src: "/images/projects/febo-4.jpg",
        alt: { fr: "Un producteur tient un tubercule d'igname", en: "A grower holding a yam tuber" },
        sourceUrl: `${UNSPLASH}dwk1JW76h5M`,
      },
    ],
  },
  {
    slug: "agropole-adenso",
    name: "Agropole ADENSO",
    fullName: { fr: "Agropole de maïs et de soja du Nyong-et-So'o", en: "Nyong-et-So'o maize and soya agropole" },
    domain: { fr: "Agriculture", en: "Agriculture" },
    period: { fr: "Présenté en 2017", en: "Presented in 2017" },
    area: { fr: "Nkolmetet, Nyong-et-So'o (Centre)", en: "Nkolmetet, Nyong-et-So'o (Centre region)" },
    summary: {
      fr: "Une plantation de maïs de 1 000 ha portée par l'association ADENSO, où la MC² de Nkolmetet accorde des microcrédits adossés aux récoltes des producteurs.",
      en: "A 1,000 ha maize plantation run by the ADENSO association, where the Nkolmetet MC² grants microloans backed by the producers' harvests.",
    },
    description: [
      {
        fr: "Des filles et fils du Nyong-et-So'o se sont regroupés dans l'ADENSO, l'Association pour le développement économique du Nyong et So'o, pour développer leur département. L'association a été l'un des principaux artisans de la MC² de Nkolmetet, ouverte le 15 février 2018. Cette MC² est un maillon essentiel de son projet : un agropole de maïs et de soja.",
        en: "People from Nyong-et-So'o came together in ADENSO, the Association for the Economic Development of Nyong and So'o, to develop their division. The association was one of the main forces behind the Nkolmetet MC², opened on 15 February 2018. That MC² is a key link in its project: a maize and soya agropole.",
      },
      {
        fr: "Le projet a été présenté le 5 août 2017 à Mbalmayo, à l'assemblée générale annuelle de l'ADENSO. Le département comptait alors trois MC², à Mbalmayo, Mengueme et Ngomedzap, et celle de Nkolmetet devait être la quatrième. Pour le Dr K. Fokam, père fondateur d'ADAF, le développement d'une communauté passe par cinq phases : la sensibilisation, l'épargne, l'investissement individuel, l'investissement communautaire et les projets sociaux. La MC² de Nkolmetet aborde d'emblée les trois premières. L'agropole relève de la quatrième, qui réunit le groupe Afriland First Bank, l'État et ses partenaires, les populations et l'ADENSO. Le secrétaire exécutif d'ADAF a présenté le mécanisme, déjà éprouvé à Niété et à Eséka, et l'assemblée a retenu le maïs. Le Dr Fokam a proposé de créer un fonds de garantie et y a apporté 5 millions FCFA.",
        en: "The project was presented on 5 August 2017 in Mbalmayo, at ADENSO's annual general meeting. The division then had three MC², in Mbalmayo, Mengueme and Ngomedzap, and Nkolmetet was to be the fourth. For Dr K. Fokam, ADAF's founding father, a community develops in five phases: awareness, savings, individual investment, community investment and social projects. The Nkolmetet MC² takes on the first three straight away. The agropole belongs to the fourth, which brings together the Afriland First Bank group, the State and its partners, local people and ADENSO. ADAF's executive secretary presented the mechanism, already proven in Niété and Eséka, and the meeting chose maize. Dr Fokam proposed setting up a guarantee fund and put 5 million FCFA into it.",
      },
      {
        fr: "L'agropole repose sur une plantation de 1 000 ha : 600 ha de plantation moderne appartenant à la coopérative ADENSO, et 400 ha à des producteurs satellites, élites et petits producteurs, qui ont chacun de 2 à 8 ha. La coopérative leur fournit des intrants et une assistance technique pendant la saison, et leur garantit l'achat de la récolte à un prix minimum.",
        en: "The agropole is built on a 1,000 ha plantation: 600 ha of modern plantation owned by the ADENSO cooperative, and 400 ha owned by satellite producers, local elites and smallholders, each with 2 to 8 ha. The cooperative gives them farm inputs and technical support during the season, and guarantees to buy their harvest at a minimum price.",
      },
      {
        fr: "Les producteurs sont payés par la MC², qui retient le remboursement des crédits qu'ils ont pu prendre, jusqu'à 60 % de la valeur estimée de leur récolte. 5 % vont au fonctionnement de la coopérative et 5 % à un fonds de stabilisation contre les chutes de prix. Un prestataire expérimenté supervise la production, l'après-récolte et la vente, et transmet son savoir-faire à la coopérative.",
        en: "Producers are paid through the MC², which deducts the repayment of any loans they took, of up to 60% of the estimated value of their harvest. 5% goes to running the cooperative and 5% to a stabilisation fund against falling prices. An experienced contractor supervises production, post-harvest work and sales, and passes its know-how on to the cooperative.",
      },
      {
        fr: "Le projet vise 4 400 tonnes de maïs par an, de quoi réduire de 2,2 % le déficit du Cameroun, estimé à 200 000 tonnes. Dans le département, un maïs cultivé de façon moderne peut donner 5 t/ha, contre 2 t/ha en culture de subsistance. Le modèle d'agropole a été conçu par le groupe Afriland First Bank et déjà éprouvé à Eséka, autour du palmier à huile.",
        en: "The project aims for 4,400 tonnes of maize a year, enough to cut Cameroon's shortfall, estimated at 200,000 tonnes, by 2.2%. In the division, maize grown with modern methods can yield 5 t/ha, against 2 t/ha in subsistence farming. The agropole model was designed by the Afriland First Bank group and has already proved itself in Eséka, with oil palms.",
      },
    ],
    adafRole: {
      fr: "ADAF apporte son assistance technique à la création et à la gestion de la MC² de Nkolmetet. Avec Afriland First Bank et le MINADER, elle aide l'ADENSO à réunir les financements et conseille le projet.",
      en: "ADAF provides technical assistance for setting up and running the Nkolmetet MC². With Afriland First Bank and MINADER, it helps ADENSO raise funding and advises the project.",
    },
    partners: ["ADENSO", "Afriland First Bank", "MINADER"],
    figures: [
      { value: 1000, suffix: "\u00a0ha", label: { fr: "de plantation, dont 600 ha pour la coopérative", en: "of plantation, 600 ha of it for the cooperative" } },
      { value: 4400, suffix: "\u00a0t", label: { fr: "de maïs par an visées", en: "of maize a year targeted" } },
      {
        value: 60,
        suffix: { fr: "\u00a0%", en: "%" },
        label: { fr: "de la récolte estimée : le plafond des crédits aux producteurs", en: "of the estimated harvest: the ceiling on loans to producers" },
      },
    ],
    figureGroups: [
      {
        title: { fr: "Rendement du maïs", en: "Maize yield" },
        figures: [
          { value: 5, suffix: "\u00a0t/ha", label: { fr: "en culture moderne", en: "with modern methods" } },
          { value: 2, suffix: "\u00a0t/ha", label: { fr: "en culture de subsistance", en: "in subsistence farming" } },
        ],
      },
      {
        title: { fr: "Repères", en: "Landmarks" },
        figures: [
          { value: 2017, isYear: true, label: { fr: "présentation du projet, à Mbalmayo", en: "project presented, in Mbalmayo" } },
          { value: 2018, isYear: true, label: { fr: "ouverture de la MC² de Nkolmetet", en: "Nkolmetet MC² opens" } },
          { value: 2.2, decimals: 1, suffix: { fr: "\u00a0%", en: "%" }, label: { fr: "du déficit national en maïs comblé", en: "of the national maize shortfall covered" } },
        ],
      },
    ],
    figuresSource: {
      fr: "Source : Le Défi du Pauvre, le magazine d'ADAF : n° 29 (octobre 2017) et n° 31 (juillet 2018). Objectifs du projet en 2018.",
      en: "Source: Le Défi du Pauvre, ADAF's magazine: no. 29 (October 2017) and no. 31 (July 2018). The project's targets in 2018.",
    },
    photos: [
      {
        src: "/images/projects/agropole-adenso-harvest.jpg",
        alt: { fr: "La récolte mécanisée d'un champ de maïs, vue du ciel", en: "A maize field being harvested by machine, seen from above" },
        sourceUrl: `${UNSPLASH}9mqheO0E3ls`,
        focus: "50% 25%",
      },
      {
        src: "/images/projects/agropole-adenso-1.jpg",
        alt: {
          fr: "La foule devant le siège de la MC² de Nkolmetet, le jour de son ouverture",
          en: "The crowd outside the Nkolmetet MC² head office on its opening day",
        },
        sourceUrl: MAGAZINE_31,
      },
      {
        src: "/images/projects/agropole-adenso-2.jpg",
        alt: { fr: "Un jeune agriculteur au milieu de son champ de maïs", en: "A young farmer standing in his maize field" },
        sourceUrl: `${UNSPLASH}pV2Kw7Tts14`,
      },
    ],
  },
  {
    slug: "formation-agents",
    name: { fr: "Formation des agents", en: "Staff training" },
    fullName: {
      fr: "Formation initiale des agents des MC² et des MUFFA",
      en: "Initial training for MC² and MUFFA staff",
    },
    domain: { fr: "Éducation et formation", en: "Education and training" },
    area: { fr: "Les MC² et les MUFFA du Cameroun", en: "MC² and MUFFA across Cameroon" },
    summary: {
      fr: "La formation des nouveaux agents des MC² et des MUFFA : une formation théorique et un stage pratique dans une unité, puis un rapport soutenu devant un jury.",
      en: "Training for new MC² and MUFFA staff: classroom training and a practical placement in a local unit, then a report defended before a jury.",
    },
    description: [
      {
        fr: "Les nouveaux agents des MC² et des MUFFA suivent une formation initiale. La session 2018 a été lancée le 2 juillet au PKFokam Institute of Excellence, en présence du président du conseil d'administration de l'AMC² et du secrétaire exécutif d'ADAF. Une trentaine d'apprenants y ont suivi pendant un mois et demi une phase théorique : comptabilité, opérations de banque, philosophie du modèle MC², réglementation et communication. Ils ont ensuite fait un stage dans une MC² ou une MUFFA en activité, puis rédigé un rapport de fin de formation, soutenu devant un jury.",
        en: "New MC² and MUFFA staff follow an initial training course. The 2018 session opened on 2 July at the PKFokam Institute of Excellence, with the chair of the AMC² board and ADAF's executive secretary. About thirty trainees spent a month and a half in class: accounting, banking operations, the philosophy of the MC² model, regulations and communication. They then did a placement in a working MC² or MUFFA, and wrote a final report, defended before a jury.",
      },
      {
        fr: "Les agents sont aussi formés aux nouvelles règles du secteur. En mai 2018, sept représentants des MC² ont suivi à Libreville l'atelier de la COBAC sur eSESAME, le portail par lequel les établissements de microfinance de la CEMAC envoient chaque trimestre leurs états réglementaires. À leur retour, cette formation a été transmise à tous les agents des MC² et aux contrôleurs d'ADAF, à l'aide d'un guide de déclaration.",
        en: "Staff are also trained in the sector's new rules. In May 2018, seven MC² representatives attended the COBAC workshop in Libreville on eSESAME, the portal through which CEMAC microfinance institutions send their regulatory returns every quarter. On their return, the training was passed on to all MC² staff and ADAF's controllers, using a reporting guide.",
      },
      {
        fr: "En 2015, la loi de finances a soumis les établissements de microfinance de 1re catégorie, dont les MC² et les MUFFA, à l'impôt sur les sociétés. ADAF a alors organisé une série d'ateliers à Yaoundé, Bafoussam, Nkongsamba et Bamenda pour leurs managers et leurs comptables : les impôts, taxes et obligations qui s'appliquent désormais à leurs établissements, et la façon de les traiter en comptabilité. Un cabinet de conseil fiscal et un cabinet comptable ont animé les modules.",
        en: "In 2015, the finance law made category 1 microfinance institutions, the MC² and MUFFA among them, liable to corporate tax. ADAF then ran a series of workshops in Yaoundé, Bafoussam, Nkongsamba and Bamenda for their managers and accountants: the taxes, duties and obligations that now apply to their institutions, and how to account for them. A tax advisory firm and an accounting firm led the modules.",
      },
      {
        fr: "Du 6 juin au 4 juillet 2017, l'AMC² a réuni les présidents des conseils d'administration et les gérants des MC² dans cinq villes : Bamenda pour le Nord-Ouest et le Sud-Ouest, Bafoussam pour l'Ouest, Nkongsamba pour le Littoral, Yaoundé pour le Centre, le Sud et l'Est, et Garoua pour l'Adamaoua, le Nord et l'Extrême-Nord. À chaque étape, le président du conseil d'administration de l'AMC² était accompagné du secrétaire exécutif d'ADAF et d'agents d'ADAF et d'Afriland First Bank. Les cadres d'ADAF ont présenté les statistiques du réseau, le portefeuille de crédit et son assainissement, le risque opérationnel et le contrôle interne ; le juriste d'ADAF a exposé les risques juridiques. Le secrétaire exécutif d'ADAF a formé les participants aux normes prudentielles de la COBAC, présenté le PAD-MC²/MUFFA et, avec le président de l'AMC², les projets de règlements de la COBAC.",
        en: "From 6 June to 4 July 2017, AMC² brought MC² board chairs and managers together in five cities: Bamenda for the North-West and South-West, Bafoussam for the West, Nkongsamba for the Littoral, Yaoundé for the Centre, South and East, and Garoua for the Adamawa, North and Far North. At each stage, the chair of the AMC² board was joined by ADAF's executive secretary and by ADAF and Afriland First Bank staff. ADAF managers presented the network's statistics, the credit portfolio and its cleanup, operational risk and internal control; ADAF's legal officer covered legal risks. ADAF's executive secretary trained participants in COBAC prudential standards, and presented PAD-MC²/MUFFA and, with the AMC² chair, the draft COBAC regulations.",
      },
      {
        fr: "L'éducation touche aussi les membres. À Njinikom, dans le Nord-Ouest, la MC² ouverte en 2003 a lancé le programme « Crédit et épargne avec éducation » : des prêts de groupe accompagnés d'une alphabétisation fonctionnelle, qui permet aux membres de tenir eux-mêmes leurs comptes. En trois ans, le nombre de femmes membres est passé de quelques centaines à plus de deux mille.",
        en: "Education reaches members too. In Njinikom, in the North-West, the MC² opened in 2003 launched a “Credit and Savings with Education” programme: group loans together with functional literacy, so members can keep their own accounts. Within three years, the number of women members grew from a few hundred to more than two thousand.",
      },
    ],
    adafRole: {
      fr: "La formation fait partie de l'assistance technique qu'ADAF apporte aux MC² et aux MUFFA, avec l'audit, le contrôle et l'assistance comptable. Le PAD-MC²/MUFFA finance aussi la formation de leurs élus et de leurs agents.",
      en: "Training is part of the technical assistance ADAF gives the MC² and MUFFA, along with audit, control and accounting support. PAD-MC²/MUFFA also funds training for their elected officials and staff.",
    },
    partners: ["AMC²", "PKFokam Institute of Excellence"],
    figures: [
      { value: 1.5, decimals: 1, suffix: { fr: "\u00a0mois", en: "\u00a0months" }, label: { fr: "de cours avant le stage", en: "of classes before the placement" } },
      { value: 888, label: { fr: "élus et agents formés par le PAD-MC²/MUFFA, fin 2016", en: "elected officials and staff trained by PAD-MC²/MUFFA, end 2016" } },
      { value: 2000, suffix: "+", label: { fr: "femmes membres de la MC² de Njinikom après trois ans", en: "women members of the Njinikom MC² after three years" } },
    ],
    figureGroups: [
      {
        title: { fr: "En 2015", en: "In 2015" },
        figures: [
          { value: 4, label: { fr: "villes où managers et comptables ont été formés à la fiscalité", en: "towns where managers and accountants were trained in tax" } },
        ],
      },
      {
        title: { fr: "En 2017", en: "In 2017" },
        figures: [
          { value: 5, label: { fr: "villes de la tournée de l'AMC², pour les 10 régions", en: "cities on the AMC² tour, covering all 10 regions" } },
        ],
      },
      {
        title: { fr: "En 2018", en: "In 2018" },
        figures: [
          { value: 30, label: { fr: "apprenants environ dans la session de juillet", en: "trainees or so in the July session" } },
          { value: 7, label: { fr: "représentants des MC² formés à eSESAME à Libreville", en: "MC² representatives trained in eSESAME in Libreville" } },
        ],
      },
    ],
    figuresSource: {
      fr: "Source : Le Défi du Pauvre, le magazine d'ADAF : n° 22 (septembre 2015), n° 28 (août 2017), n° 29 (octobre 2017) et n° 31 (juillet 2018).",
      en: "Source: Le Défi du Pauvre, ADAF's magazine: no. 22 (September 2015), no. 28 (August 2017), no. 29 (October 2017) and no. 31 (July 2018).",
    },
    photos: [
      {
        src: "/images/projects/formation-agents-class.jpg",
        alt: { fr: "Des apprenants attentifs pendant une séance de formation", en: "Trainees listening closely during a training session" },
        sourceUrl: `${UNSPLASH}MDcaad-_hv0`,
      },
      {
        src: "/images/projects/formation-agents-1.jpg",
        alt: {
          fr: "Les apprenants et leurs formateurs au lancement de la session 2018",
          en: "Trainees and their trainers at the start of the 2018 session",
        },
        sourceUrl: MAGAZINE_31,
      },
      {
        src: "/images/projects/formation-agents-2.jpg",
        alt: { fr: "La délégation des MC² et d'ADAF à l'atelier eSESAME de Libreville", en: "The MC² and ADAF delegation at the eSESAME workshop in Libreville" },
        sourceUrl: MAGAZINE_31,
      },
      {
        src: "/images/projects/formation-agents-3.jpg",
        alt: { fr: "L'équipe de la MC² d'Edéa, ouverte en mai 2018", en: "The staff of the Edéa MC², opened in May 2018" },
        sourceUrl: MAGAZINE_31,
      },
      {
        src: "/images/projects/formation-agents-4.jpg",
        alt: {
          fr: "Les managers et comptables des MC² et des MUFFA à l'atelier sur la fiscalité de Yaoundé, en 2015",
          en: "MC² and MUFFA managers and accountants at the Yaoundé tax workshop, 2015",
        },
        sourceUrl: MAGAZINE_22,
      },
      {
        src: "/images/projects/formation-agents-5.jpg",
        alt: {
          fr: "Les participants à l'étape de Nkongsamba de la tournée de l'AMC², en juin 2017",
          en: "Participants at the Nkongsamba stage of the AMC² tour, June 2017",
        },
        sourceUrl: MAGAZINE_29,
      },
    ],
  },
]

/** The project's name in the given language. */
export function projectName(project: Project, locale: Locale): string {
  return typeof project.name === "string" ? project.name : project.name[locale]
}

export function projectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}
