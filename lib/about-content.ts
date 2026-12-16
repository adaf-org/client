import type { Locale } from "@/lib/i18n"

/**
 * About page content that the CMS does not hold yet, shaped like the future
 * Strapi types (an `about-identity` block, `milestone` and `governance-body`
 * collections). Source: ADAF's presentation deck (Aug. 2026), slides 3, 6, 8,
 * 11, 15–16 and 18. ADAF's dated history (request list, item 1) and the
 * composition of each body (item 5) will complete it.
 */

type Text = Record<Locale, string>

export const IDENTITY = {
  /** Deck, slide 3. */
  definition: {
    fr: "L'ADAF (Appropriate Development for Africa Foundation) est une association à but non lucratif, au service de la microfinance et du développement durable.",
    en: "ADAF (Appropriate Development for Africa Foundation) is a not-for-profit association working for microfinance and sustainable development.",
  } satisfies Text,
  /** Deck, slide 6. */
  purpose: {
    fr: "Son but : promouvoir le développement, la solidarité, la dignité humaine, l'éducation, la recherche, l'innovation et le bien-être des populations africaines.",
    en: "Its purpose: to promote development, solidarity, human dignity, education, research, innovation and the well-being of African people.",
  } satisfies Text,
  /** Under the head office photo (ADAF's own, from the deck). */
  officeCaption: {
    fr: "Le siège de l'ADAF, nouvelle route Bastos, à Yaoundé.",
    en: "ADAF's head office on the Nouvelle route Bastos, Yaoundé.",
  } satisfies Text,
  facts: [
    {
      label: { fr: "Statut", en: "Status" },
      value: { fr: "Association à but non lucratif", en: "Not-for-profit association" },
    },
    { label: { fr: "Création", en: "Founded" }, value: { fr: "1992", en: "1992" } },
    {
      label: { fr: "Autorisation", en: "Authorisation" },
      value: {
        fr: "Arrêté n° 0336/MINAT/DAF/SDLP/SAC du 30 novembre 1994",
        en: "Order no. 0336/MINAT/DAF/SDLP/SAC of 30 November 1994",
      },
    },
    { label: { fr: "Siège", en: "Head office" }, value: { fr: "Yaoundé, Cameroun", en: "Yaoundé, Cameroon" } },
  ] satisfies { label: Text; value: Text }[],
}

export interface Milestone {
  year: number
  text: Text
}

/** Dated milestones, oldest first. Only dates the deck states. */
export const MILESTONES: Milestone[] = [
  {
    year: 1992,
    text: {
      fr: "Création de l'ADAF. La première MC² ouvre ses portes : une mutuelle de développement rural créée et gérée par la population, avec l'assistance technique de l'ADAF.",
      en: "ADAF is founded. The first MC² opens: a rural development mutual created and run by local people, with ADAF's technical support.",
    },
  },
  {
    year: 1994,
    text: {
      fr: "Le ministère de l'Administration territoriale autorise l'ADAF à exercer au Cameroun.",
      en: "The Ministry of Territorial Administration authorises ADAF to operate in Cameroon.",
    },
  },
  {
    year: 1998,
    text: {
      fr: "Première MUFFA à Yaoundé, à l'initiative du Women Investment Club : le début d'un réseau d'établissements de microfinance créé et géré par des femmes.",
      en: "First MUFFA in Yaoundé, on the initiative of the Women Investment Club: the start of a network of microfinance institutions created and run by women.",
    },
  },
  {
    year: 2019,
    text: {
      fr: "Le réseau MC² compte 125 mutuelles de développement rural dans les 10 régions et touche près de 3 millions de personnes. Sur directive de la COBAC, l'ADAF en arrête le suivi et se consacre au réseau MUFFA.",
      en: "The MC² network has 125 rural development mutuals in all 10 regions and reaches nearly 3 million people. Following a COBAC directive, ADAF stops monitoring it and focuses on the MUFFA network.",
    },
  },
  {
    year: 2025,
    text: {
      fr: "Le réseau MUFFA compte 15 unités dans 5 régions et touche 148 176 personnes.",
      en: "The MUFFA network has 15 units in 5 regions and reaches 148,176 people.",
    },
  },
]

export interface GovernanceBody {
  id: string
  name: Text
  /** Who leads or embodies it, when known. */
  holder?: Text
  /** In-page anchor with more about the holder. */
  anchor?: string
}

/** Deck, slide 8: the four bodies that run ADAF. Holder of the secretariat: the CMS team list. */
export const GOVERNANCE: GovernanceBody[] = [
  {
    id: "founder",
    name: { fr: "Le Père fondateur", en: "The Founding Father" },
    holder: { fr: "Dr K. Fokam", en: "Dr K. Fokam" },
    anchor: "founder",
  },
  { id: "general-assembly", name: { fr: "L'Assemblée générale des membres", en: "The General Assembly of members" } },
  { id: "executive-committee", name: { fr: "Le Comité exécutif", en: "The Executive Committee" } },
  {
    id: "executive-secretariat",
    name: { fr: "Le Secrétariat exécutif", en: "The Executive Secretariat" },
    holder: { fr: "M. E. Takam, Secrétaire exécutif", en: "Mr E. Takam, Executive Secretary" },
  },
]
