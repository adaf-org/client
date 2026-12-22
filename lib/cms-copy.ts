/**
 * Reworked French for CMS texts that read as translations from English
 * ("autonomiser", title case, "Prêt à… ?"). A reviewer asked for the French to
 * be reworked (Dec 2026). The CMS also feeds the live site, so it is left as
 * is: the site swaps each text below, matched exactly, as it reads the CMS.
 * When ADAF rewrites a text in the CMS, it no longer matches and their
 * version shows. Keys are the CMS text as stored (curly apostrophes included).
 */
const FRENCH: Record<string, string> = {
  // Footer, every page.
  "Autonomiser les communautés africaines grâce au développement durable, à la finance inclusive et à l’innovation locale.":
    "Un développement durable, porté par les populations elles-mêmes : microfinance de proximité, formation et innovation locale.",
  "ADAF. Tous droits réservés. Toute reproduction ou distribution non autorisée est strictement interdite.":
    "ADAF. Tous droits réservés. Toute reproduction ou diffusion sans autorisation est interdite.",
  "Prêt à soutenir le développement communautaire ?": "Vous souhaitez soutenir le développement local ?",
  "Rejoignez-nous pour bâtir un avenir plus inclusif, durable et autonome pour les communautés africaines.":
    "Institutions, entreprises ou particuliers : rejoignez l’ADAF pour aider les populations à bâtir elles-mêmes leur développement.",

  // Home.
  "Autonomiser les communautés africaines par le développement durable":
    "Un développement à visage humain, porté par les populations",
  "Analyses et retours d’expérience de l’ADAF sur la microfinance, le développement rural et l’autonomisation des femmes.":
    "Analyses et retours d’expérience de l’ADAF sur la microfinance, le développement rural et la promotion de la femme.",
  "Comment les coopératives rurales transforment les communautés": "Les coopératives rurales, un levier pour les villages",
  "L’importance des écoles agricoles pour l’autonomie": "Les écoles agricoles, premier pas vers l’autonomie",

  // About.
  "Faire progresser le développement de l’Afrique par l’autonomisation et l’action":
    "Aider les populations à bâtir elles-mêmes leur développement",
  "Forte de plusieurs décennies d’expérience de terrain, l’ADAF autonomise les communautés à travers l’Afrique grâce à la finance inclusive, à la formation et au développement. Qu’il s’agisse d’améliorer les moyens de subsistance en milieu rural ou de promouvoir l’égalité des genres, nos programmes apportent un impact concret. Rejoignez-nous pour façonner ensemble un avenir meilleur.":
    "Depuis 1992, l’ADAF accompagne les populations du Cameroun dans leur propre développement : microfinance de proximité, coopératives agricoles, formation et recherche. Améliorer les conditions de vie en milieu rural, promouvoir la femme, restaurer la dignité humaine : nos programmes partent des besoins des populations et s’appuient sur leurs propres forces.",
  "Fondée en 1992, l’ADAF œuvre à réduire la pauvreté en promouvant un développement inclusif au sein des communautés africaines. De la microfinance à l’agriculture coopérative, nous avons collaboré avec des leaders locaux pour créer de réelles opportunités. Notre approche allie travail de terrain et recherche afin de soutenir un changement durable, porté localement.":
    "Fondée en 1992, l’ADAF lutte contre la pauvreté en favorisant un développement endogène, porté par les populations elles-mêmes. De la microfinance aux coopératives agricoles, elle travaille avec les responsables locaux pour créer des activités durables, en alliant action de terrain et recherche.",
  "MC² opérationnelles dans les 10 régions (2019)": "MC² en activité dans les 10 régions (fin 2019)",
  "Personnes touchées par le réseau MC² (2019)": "Personnes touchées par le réseau MC² (fin 2019)",
  "Micro-entreprises financées par MITFUND": "Microentreprises financées par le MITFUND",
  "La restauration de la dignité humaine. Fidèle à la pensée de son Père Fondateur, le Dr K. Fokam, l’ADAF défend un développement à visage humain : endogène, partant de la base vers le sommet, qui aide l’homme à s’aider lui-même.":
    "La restauration de la dignité humaine. Fidèle à la pensée de son Père fondateur, le Dr K. Fokam, l’ADAF défend un développement à visage humain : endogène, partant de la base vers le sommet, qui aide l’homme à s’aider lui-même.",

  // Partners.
  "Nous Autonomisons Ensemble": "Agir ensemble",
  "À l’ADAF, nous croyons au pouvoir de la collaboration. Nos partenaires — locaux et internationaux — nous aident à bâtir des systèmes financiers inclusifs, à soutenir l’innovation agricole et à offrir des solutions durables partout en Afrique.":
    "À l’ADAF, nous croyons à la force du travail en commun. Nos partenaires, au Cameroun comme à l’étranger, nous aident à bâtir une finance de proximité, à soutenir l’innovation agricole et à proposer des solutions durables aux populations.",
  "En Savoir Plus": "En savoir plus",
  "En Savoir Plus sur MUFFA": "En savoir plus sur la MUFFA",
  "En Savoir Plus sur MC2": "En savoir plus sur les MC²",
  "Nos Partenaires": "Nos partenaires",
  "À la Fondation ADAF, nous croyons fermement que le développement durable en Afrique repose sur des partenariats solides et stratégiques. Depuis notre création, nous collaborons étroitement avec des institutions engagées qui partagent notre vision : bâtir une Afrique autonome, prospère et unie.":
    "Pour l’ADAF, un développement durable repose sur des partenariats solides. Depuis sa création, elle travaille avec des institutions qui partagent sa vision : une Afrique autonome, prospère et unie.",

  // News.
  "Actualités du développement local": "Actualités",
  "Restez connecté au développement local en Afrique : récits de terrain, nouvelles de nos programmes et regards d’experts de l’équipe ADAF.":
    "Récits de terrain, nouvelles de nos programmes et analyses de l’équipe de l’ADAF sur le développement local.",
}

/** The reworked French for a CMS text, or the text itself. No-break spaces (before "?", ":") match plain ones. */
export function cmsCopy(text: string): string {
  return FRENCH[text.replace(/[\u00a0\u202f]/g, " ").trim()] ?? text
}

/** A CMS response with every string that has reworked French replaced (other values kept as is). */
export function reviseCmsCopy<T>(value: T): T {
  if (typeof value === "string") return cmsCopy(value) as T
  if (Array.isArray(value)) return value.map(reviseCmsCopy) as T
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, reviseCmsCopy(item)])) as T
  }
  return value
}
