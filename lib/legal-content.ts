import type { Locale } from "./i18n"
import type { RouteKey } from "./routes"

/**
 * Legal notice, privacy policy, terms of use and cookie policy (spec items 26–27),
 * and the accessibility statement (plan, phase 1).
 *
 * Shaped like a future Strapi `legal-page` type: one document per key, a list
 * of sections, each a list of blocks. The text comes from the draft shared with
 * ADAF on 11 December 2026 (ADAF_Mentions_legales_et_politiques_PROJET),
 * brought up to date with what the site does today: the S'engager forms and
 * applications with files, the OpenStreetMap tiles of the maps, and ADAF's
 * Hostinger mailbox for form messages.
 *
 * Each document has its own review state (LEGAL_REVIEW). While a document is a
 * "draft", its page shows a draft notice, is kept out of search engines, the
 * sitemap and the footer, and every `pending` point is highlighted. Switch it
 * to "validated" only once ADAF has approved it and its date is set: a unit
 * test refuses "validated" with a point left open or no date.
 */

export const LEGAL_KEYS = ["legalNotice", "privacy", "terms", "cookies", "accessibility"] as const satisfies readonly RouteKey[]
export type LegalKey = (typeof LEGAL_KEYS)[number]

export interface LegalReview {
  status: "draft" | "validated"
  /** Date the validated text went online (ISO yyyy-mm-dd); null while draft. */
  updatedOn: string | null
}

// Validated by ADAF on 15 December 2026; reworded on 22 December to write "ADAF" without
// the article ("l'ADAF" → "ADAF"), as ADAF does, approved for the site on that day.
const VALIDATED_22_DEC: LegalReview = { status: "validated", updatedOn: "2026-12-22" }

export const LEGAL_REVIEW: Record<LegalKey, LegalReview> = {
  legalNotice: VALIDATED_22_DEC,
  privacy: VALIDATED_22_DEC,
  terms: VALIDATED_22_DEC,
  cookies: VALIDATED_22_DEC,
  // Written on 16 December 2026, not yet seen by ADAF.
  accessibility: { status: "draft", updatedOn: null },
}

/** A run of text: plain, a point ADAF must complete or confirm, or a link. */
export type Inline =
  | string
  | { pending: string }
  | { to: LegalKey | "contact"; text: string }
  | { href: string; text: string }

export type Block =
  | { p: Inline[] }
  | { list: Inline[][] }
  | { table: { head?: string[]; rows: Inline[][][] } }

export interface LegalSection {
  heading: string
  blocks: Block[]
}

export interface LegalDocument {
  title: string
  description: string
  sections: LegalSection[]
}

const p = (...parts: Inline[]): Block => ({ p: parts })
const list = (...items: (Inline | Inline[])[]): Block => ({ list: items.map((item) => (Array.isArray(item) ? item : [item])) })
const cell = (...parts: Inline[]) => parts

const EMAIL = "contact@adaf-cm.com"
const mail: Inline = { href: `mailto:${EMAIL}`, text: EMAIL }
const PHONE = "(+237) 222 20 07 67"
const phone: Inline = { href: "tel:+237222200767", text: PHONE }
const WCAG_URL = "https://www.w3.org/TR/WCAG22/"

const fr: Record<LegalKey, LegalDocument> = {
  legalNotice: {
    title: "Mentions légales",
    description: "Qui édite et héberge le site d'ADAF, et les règles de réutilisation de ses contenus.",
    sections: [
      {
        heading: "Éditeur du site",
        blocks: [
          p("Le site www.adaf-cm.com est édité par :"),
          {
            table: {
              rows: [
                [cell("Dénomination"), cell("ADAF – Appropriate Development for Africa Foundation")],
                [
                  cell("Statut"),
                  cell(
                    "Association à but non lucratif, autorisée à exercer au Cameroun par l'arrêté n° 0336/MINAT/DAF/SDLP/SAC du 30 novembre 1994 du ministère de l'Administration territoriale (MINAT)",
                  ),
                ],
                [cell("Siège"), cell("BP 11 646, Nouvelle route Bastos (en face de la Banque mondiale), Yaoundé, Cameroun")],
                [cell("Téléphone"), cell(phone)],
                [cell("E-mail"), cell(mail)],
                [cell("Directeur de la publication"), cell("M. Évariste Takam, Secrétaire exécutif")],
              ],
            },
          },
        ],
      },
      {
        heading: "Hébergement",
        blocks: [
          p("Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com)."),
          p(
            "Les contenus éditoriaux sont gérés au moyen d'un logiciel de gestion de contenu installé sur un serveur loué auprès de Hostinger (hostinger.com), qui fournit aussi la messagerie d'ADAF. Les images sont stockées et diffusées par Cloudinary (cloudinary.com).",
          ),
        ],
      },
      {
        heading: "Conception et réalisation",
        blocks: [p("Le site est conçu et développé en interne par ADAF.")],
      },
      {
        heading: "Propriété intellectuelle",
        blocks: [
          p(
            "Les textes, logos, photographies, graphismes et documents publiés sur ce site sont la propriété d'ADAF ou de ses partenaires, ou sont utilisés avec l'autorisation de leurs auteurs. Toute reproduction, représentation ou diffusion, totale ou partielle, sans l'autorisation écrite préalable d'ADAF est interdite, sauf courte citation mentionnant la source.",
          ),
          p("Les logos des partenaires appartiennent à leurs titulaires respectifs et ne sont reproduits qu'avec leur accord."),
          p(
            "Crédits photographiques : certaines illustrations proviennent des banques d'images Unsplash et Magnific, utilisées selon leur licence. Le portrait du fondateur est l'œuvre de Gilles.papy, publiée sur Wikimedia Commons sous licence ",
            { href: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", text: "CC BY-SA 4.0" },
            ", recadrée.",
          ),
        ],
      },
      {
        heading: "Liens vers d'autres sites",
        blocks: [
          p(
            "Le site peut contenir des liens vers des sites tiers (partenaires, réseaux sociaux). ADAF n'exerce aucun contrôle sur ces sites et n'est pas responsable de leur contenu ni de leurs pratiques en matière de données personnelles.",
          ),
        ],
      },
      {
        heading: "Responsabilité",
        blocks: [
          p(
            "ADAF s'efforce de publier des informations exactes et à jour, mais ne peut garantir l'absence d'erreur ou d'omission. Les chiffres présentés sont datés et sourcés. Pour signaler une erreur, écrivez à ",
            mail,
            ".",
          ),
        ],
      },
      {
        heading: "Données personnelles et cookies",
        blocks: [
          p(
            "Le traitement des données personnelles est décrit dans la ",
            { to: "privacy", text: "Politique de confidentialité" },
            ", et l'usage des cookies dans la ",
            { to: "cookies", text: "Politique relative aux cookies" },
            ".",
          ),
        ],
      },
      {
        heading: "Droit applicable",
        blocks: [
          p(
            "Le présent site et ses mentions légales sont soumis au droit camerounais. À défaut de règlement amiable, tout litige relèvera des juridictions compétentes de Yaoundé.",
          ),
        ],
      },
    ],
  },

  privacy: {
    title: "Politique de confidentialité",
    description: "Quelles données personnelles le site d'ADAF traite, pourquoi, combien de temps, et comment exercer vos droits.",
    sections: [
      {
        heading: "Objet",
        blocks: [
          p(
            "ADAF attache une grande importance à la protection de la vie privée des personnes qui visitent son site. Cette politique explique quelles données personnelles le site traite, pourquoi, pendant combien de temps, et comment exercer vos droits. Elle s'applique dans le respect de la loi n° 2024/017 du 23 décembre 2024 relative à la protection des données à caractère personnel au Cameroun et de la loi n° 2010/012 du 21 décembre 2010 relative à la cybersécurité et la cybercriminalité au Cameroun.",
          ),
        ],
      },
      {
        heading: "Responsable du traitement",
        blocks: [
          p(
            "ADAF – Appropriate Development for Africa Foundation, BP 11 646, Nouvelle route Bastos, Yaoundé, Cameroun. Contact pour toute question relative aux données personnelles : ",
            mail,
            ".",
          ),
        ],
      },
      {
        heading: "Données traitées",
        blocks: [
          p(
            "Le site ne demande la création d'aucun compte et ne traite aucun paiement. Les messages et les fichiers envoyés par ses formulaires sont transmis par e-mail à la messagerie d'ADAF : le site lui-même n'en garde aucune copie et ne les publie pas. Il traite uniquement les données suivantes :",
          ),
          {
            table: {
              head: ["Situation", "Données", "Finalité", "Durée de conservation"],
              rows: [
                [
                  cell("Vous nous écrivez par le formulaire de contact"),
                  cell("Nom, adresse e-mail, organisation (facultatif), objet, message, langue de la page"),
                  cell("Répondre à votre demande et assurer le suivi de nos échanges"),
                  cell("3 ans après le dernier échange, puis suppression"),
                ],
                [
                  cell("Vous proposez un partenariat (page S'engager)"),
                  cell(
                    "Nom, adresse e-mail, téléphone, ville, organisation, type d'organisation, fonction et site web (facultatifs), contributions envisagées, message, document de présentation (facultatif)",
                  ),
                  cell("Étudier votre proposition et vous répondre"),
                  cell("3 ans après le dernier échange, puis suppression"),
                ],
                [
                  cell("Vous proposez votre aide bénévole (page S'engager)"),
                  cell("Nom, adresse e-mail, téléphone, ville, compétences, disponibilité, mode d'intervention, message, CV (facultatif)"),
                  cell("Étudier votre offre et vous recontacter lorsqu'une mission correspond"),
                  cell("2 ans après le dernier échange, puis suppression"),
                ],
                [
                  cell("Vous répondez à une offre (emploi, stage, bénévolat, appel)"),
                  cell(
                    "Nom, adresse e-mail, téléphone, ville, date de disponibilité, établissement (stage) ou organisation (appel), message, documents demandés par l'offre (CV, lettre de motivation, diplômes, attestation d'inscription ; pour un appel : proposition, présentation de l'organisation, budget, documents légaux)",
                  ),
                  cell("Étudier votre candidature pour cette offre uniquement"),
                  cell("2 ans après la fin du recrutement, puis suppression, sauf si vous êtes retenu(e)"),
                ],
                [
                  cell("Vous affichez une carte (page Contact, pages projets)"),
                  cell("Adresse IP, transmise par votre navigateur aux serveurs d'OpenStreetMap pour charger les fonds de carte"),
                  cell("Afficher la carte"),
                  cell("Selon la politique de la Fondation OpenStreetMap ; ADAF ne reçoit pas ces données"),
                ],
                [
                  cell("Vous consultez le site"),
                  cell(
                    "Données techniques anonymes de performance : page consultée, navigateur, type d'appareil, système d'exploitation, pays, qualité du réseau, temps de chargement",
                  ),
                  cell("Mesurer et améliorer la rapidité du site"),
                  cell("Selon la politique de Vercel ; ces données ne permettent pas de vous identifier"),
                ],
                [
                  cell("Vous consultez le site"),
                  cell("Journaux techniques du serveur : adresse IP, date et heure, page demandée, navigateur"),
                  cell("Faire fonctionner le site et le protéger contre les abus"),
                  cell("Durée limitée fixée par l'hébergeur"),
                ],
              ],
            },
          },
          p(
            "La mesure de performance (service Speed Insights de Vercel) n'utilise pas de cookie et n'est rattachée à aucun visiteur ni à aucune adresse IP. Les formulaires comportent des contrôles anti-robots qui ne collectent aucune donnée supplémentaire.",
          ),
        ],
      },
      {
        heading: "Base du traitement",
        blocks: [
          list(
            "Formulaire de contact et propositions (partenariat, bénévolat) : votre demande, exprimée en envoyant le message. Ne communiquez que les informations nécessaires à votre demande.",
            "Candidatures : votre consentement, donné en cochant la case prévue avant l'envoi, et les démarches préalables à un éventuel contrat. Vous pouvez retirer votre candidature à tout moment.",
            "Cartes, mesure de performance et journaux techniques : l'intérêt légitime d'ADAF à présenter ses implantations et à faire fonctionner un site rapide et sûr.",
          ),
        ],
      },
      {
        heading: "Destinataires",
        blocks: [
          p(
            "Vos données sont destinées aux seules personnes d'ADAF chargées de traiter votre demande ou votre candidature. Elles ne sont ni vendues, ni louées, ni cédées à des fins commerciales. Les prestataires techniques suivants y ont accès pour le compte d'ADAF, dans la limite de leur mission :",
          ),
          list(
            "Vercel Inc. (États-Unis) : hébergement du site, traitement des formulaires au moment de l'envoi, mesure de performance ;",
            "Hostinger (hostinger.com) : messagerie d'ADAF, qui reçoit et conserve les messages des formulaires et leurs pièces jointes ;",
            "Cloudinary (États-Unis) : diffusion des images du site ;",
            "Fondation OpenStreetMap (Royaume-Uni) : fonds de carte, qui reçoit l'adresse IP des personnes qui affichent une carte.",
          ),
        ],
      },
      {
        heading: "Transferts hors du Cameroun",
        blocks: [
          p(
            "Ces prestataires peuvent traiter des données hors du Cameroun, notamment aux États-Unis, au Royaume-Uni et dans l'Union européenne. ADAF veille à ce que ces transferts soient encadrés conformément à la loi n° 2024/017 et à ce que les prestataires offrent des garanties de sécurité appropriées.",
          ),
        ],
      },
      {
        heading: "Sécurité",
        blocks: [
          p(
            "Le site est accessible uniquement en connexion chiffrée (HTTPS). L'accès aux messages reçus et aux outils d'administration est réservé aux personnes habilitées. Aucun système n'étant infaillible, ADAF s'engage à vous informer et à informer l'autorité compétente en cas d'incident affectant vos données, dans les conditions prévues par la loi.",
          ),
        ],
      },
      {
        heading: "Vos droits",
        blocks: [
          p(
            "Conformément à la loi, vous disposez d'un droit d'accès, de rectification, d'effacement et d'opposition au traitement de vos données, ainsi que du droit de retirer votre consentement à tout moment. Pour les exercer, écrivez à ",
            mail,
            " ou par courrier à l'adresse du siège, en précisant votre demande. Une réponse vous sera apportée dans les meilleurs délais ",
            "et au plus tard dans le délai légal",
            ".",
          ),
          p(
            "Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous pouvez saisir l'Autorité de protection des données à caractère personnel du Cameroun.",
          ),
        ],
      },
      {
        heading: "Mineurs",
        blocks: [
          p(
            "Le site s'adresse à un public adulte. Les mineurs ne doivent pas utiliser les formulaires sans l'accord de leurs parents ou représentants légaux.",
          ),
        ],
      },
      {
        heading: "Modification de la politique",
        blocks: [
          p(
            "Cette politique pourra être modifiée, notamment lors de l'ajout de nouvelles fonctions (dons en ligne, lettre d'information). La date de dernière mise à jour figure en tête de page.",
          ),
        ],
      },
    ],
  },

  terms: {
    title: "Conditions d'utilisation",
    description: "Les règles d'utilisation du site d'ADAF et de ses formulaires.",
    sections: [
      {
        heading: "Objet",
        blocks: [
          p(
            "Les présentes conditions définissent les règles d'utilisation du site www.adaf-cm.com, édité par ADAF. En naviguant sur le site, vous acceptez ces conditions.",
          ),
        ],
      },
      {
        heading: "Accès au site",
        blocks: [
          p(
            "Le site est accessible gratuitement, sans inscription. ADAF s'efforce de le maintenir accessible en permanence, mais peut en interrompre l'accès pour maintenance, mise à jour ou en cas de difficulté technique, sans que sa responsabilité puisse être engagée.",
          ),
        ],
      },
      {
        heading: "Contenus",
        blocks: [
          p(
            "Les informations publiées sur le site sont fournies à titre d'information générale sur ADAF, ses projets et ses partenaires. Elles ne constituent ni une offre ni un engagement contractuel, sauf mention contraire. Les chiffres sont datés et peuvent évoluer.",
          ),
        ],
      },
      {
        heading: "Utilisation des formulaires",
        blocks: [
          p(
            "En utilisant le formulaire de contact ou les formulaires de la page S'engager (propositions et candidatures), vous vous engagez à fournir des informations exactes et à ne pas envoyer :",
          ),
          list(
            "de contenu illicite, injurieux, diffamatoire ou discriminatoire ;",
            "de messages publicitaires non sollicités ou d'envois automatisés ;",
            "de données personnelles concernant d'autres personnes sans leur accord ;",
            "de fichiers qui ne sont pas les vôtres ou qui contiennent un programme malveillant.",
          ),
          p("ADAF se réserve le droit de ne pas donner suite aux messages qui ne respectent pas ces règles."),
        ],
      },
      {
        heading: "Comportements interdits",
        blocks: [
          p(
            "Il est interdit de tenter d'accéder sans autorisation aux parties non publiques du site, d'en perturber le fonctionnement ou d'en extraire massivement le contenu par des moyens automatisés. De tels agissements peuvent être sanctionnés par la loi n° 2010/012 du 21 décembre 2010 relative à la cybersécurité et la cybercriminalité au Cameroun.",
          ),
        ],
      },
      {
        heading: "Propriété intellectuelle",
        blocks: [
          p(
            "Les contenus du site sont protégés. Leur réutilisation est soumise aux règles décrites dans les ",
            { to: "legalNotice", text: "Mentions légales" },
            ".",
          ),
        ],
      },
      {
        heading: "Liens",
        blocks: [
          p(
            "Vous pouvez créer un lien vers la page d'accueil ou toute page du site, à condition que ce lien ne laisse pas croire à un partenariat qui n'existe pas et ne présente pas ADAF de façon trompeuse. ADAF n'est pas responsable des sites tiers vers lesquels le site renvoie.",
          ),
        ],
      },
      {
        heading: "Responsabilité",
        blocks: [
          p(
            "ADAF ne saurait être tenue responsable des dommages résultant d'une utilisation du site non conforme aux présentes conditions, ni d'une interruption ou d'un dysfonctionnement indépendant de sa volonté.",
          ),
        ],
      },
      {
        heading: "Données personnelles",
        blocks: [
          p(
            "Le traitement de vos données personnelles est décrit dans la ",
            { to: "privacy", text: "Politique de confidentialité" },
            ".",
          ),
        ],
      },
      {
        heading: "Modification et droit applicable",
        blocks: [
          p(
            "ADAF peut modifier ces conditions à tout moment ; la version applicable est celle publiée sur le site. Les présentes conditions sont soumises au droit camerounais. À défaut de règlement amiable, tout litige relèvera des juridictions compétentes de Yaoundé.",
          ),
        ],
      },
      {
        heading: "Contact",
        blocks: [p("Pour toute question sur ces conditions : ", mail, " ou ", phone, ".")],
      },
    ],
  },

  cookies: {
    title: "Politique relative aux cookies",
    description: "Pourquoi le site d'ADAF ne dépose aucun cookie, et comment gérer ceux des sites tiers.",
    sections: [
      {
        heading: "Qu'est-ce qu'un cookie ?",
        blocks: [
          p(
            "Un cookie est un petit fichier déposé sur votre ordinateur, téléphone ou tablette lors de la visite d'un site. Il permet par exemple de mémoriser une préférence, de mesurer l'audience ou d'afficher de la publicité ciblée.",
          ),
        ],
      },
      {
        heading: "Les cookies sur le site d'ADAF",
        blocks: [
          p(
            "Le site d'ADAF ne dépose aucun cookie. Il n'utilise ni cookie de mesure d'audience, ni cookie publicitaire, ni cookie de réseau social. C'est pourquoi aucun bandeau de consentement ne s'affiche.",
          ),
          list(
            "Le choix de la langue (français ou anglais) passe par l'adresse de la page (/fr ou /en) et par la langue de votre navigateur, sans cookie.",
            "La mesure de la performance du site (Vercel Speed Insights) fonctionne sans cookie et de façon anonyme.",
            [
              "Les cartes chargent leurs fonds depuis les serveurs d'OpenStreetMap, qui reçoivent votre adresse IP (voir la ",
              { to: "privacy", text: "Politique de confidentialité" },
              ").",
            ],
          ),
        ],
      },
      {
        heading: "Sites tiers",
        blocks: [
          p(
            "Lorsque vous suivez un lien vers un site tiers (réseaux sociaux, sites de partenaires), ce site peut déposer ses propres cookies, selon sa propre politique. ADAF n'a pas de contrôle sur ces cookies.",
          ),
        ],
      },
      {
        heading: "Évolution",
        blocks: [
          p(
            "Si ADAF ajoute à l'avenir un service qui dépose des cookies (par exemple une vidéo intégrée, un outil de dons en ligne ou une mesure d'audience), cette politique sera mise à jour et votre consentement sera demandé avant tout dépôt de cookie non nécessaire au fonctionnement du site.",
          ),
        ],
      },
      {
        heading: "Gérer les cookies dans votre navigateur",
        blocks: [
          p(
            "Vous pouvez à tout moment consulter et supprimer les cookies enregistrés, ou les refuser, dans les réglages de votre navigateur (Chrome, Firefox, Safari, Edge…), rubrique « Confidentialité » ou « Cookies ».",
          ),
        ],
      },
    ],
  },
  accessibility: {
    title: "Accessibilité",
    description:
      "Ce qu'ADAF fait pour que son site soit utilisable par tous, ce qui reste à améliorer, et comment signaler une difficulté.",
    sections: [
      {
        heading: "Notre engagement",
        blocks: [
          p(
            "ADAF veut que son site soit utilisable par tous, y compris par les personnes en situation de handicap. Le site vise le niveau AA des ",
            { href: WCAG_URL, text: "Règles pour l'accessibilité des contenus Web (WCAG) 2.2" },
            ", la référence internationale publiée par le W3C.",
          ),
        ],
      },
      {
        heading: "État de conformité",
        blocks: [
          p(
            "Le site est partiellement conforme au niveau AA des WCAG 2.2. Il n'a pas encore fait l'objet d'un audit complet par un organisme extérieur. Cette déclaration sera mise à jour après cet audit.",
          ),
        ],
      },
      {
        heading: "Ce qui est fait",
        blocks: [
          list(
            "Chaque page indique sa langue (français ou anglais) et commence par un lien pour aller directement au contenu.",
            "Les titres, les menus et le fil d'Ariane structurent les pages pour la navigation au clavier et avec un lecteur d'écran.",
            "L'élément qui a le focus du clavier est toujours signalé visuellement.",
            "Les formulaires signalent les champs obligatoires, annoncent les erreurs et les relient aux champs concernés.",
            "Les animations s'arrêtent si vous avez demandé à votre appareil de les réduire.",
            "Les cartes (bureau d'ADAF, agences des projets) sont accompagnées de la même information en texte : l'adresse ou la liste des agences.",
          ),
        ],
      },
      {
        heading: "Comment le site est vérifié",
        blocks: [
          p(
            "Des tests automatiques passent toutes les pages principales du site, en français et en anglais, à l'outil axe (règles des WCAG 2.0, 2.1 et 2.2, niveaux A et AA). Lors du dernier passage, le 16 décembre 2026, ils n'ont relevé aucune erreur grave ou critique.",
          ),
          p(
            "Ces tests ne détectent qu'une partie des problèmes. Une vérification manuelle complète (lecteurs d'écran, zoom à 200 %, petits écrans) et un audit extérieur sont prévus.",
          ),
        ],
      },
      {
        heading: "Limites connues",
        blocks: [
          list(
            "Sur les cartes, les repères ne sont accessibles ni au clavier ni aux lecteurs d'écran. La même information est donnée en texte à côté de la carte.",
            "En tête de certaines pages, le texte posé sur une photo est renforcé par une ombre, mais son contraste n'a pas été mesuré sur toute la surface de la photo.",
          ),
        ],
      },
      {
        heading: "Signaler une difficulté",
        blocks: [
          p(
            "Si vous ne parvenez pas à accéder à un contenu ou à un service du site, écrivez à ",
            mail,
            " ou appelez le ",
            phone,
            " en indiquant la page concernée et la difficulté rencontrée. ADAF vous répondra et vous transmettra l'information sous une autre forme. Vous pouvez aussi passer par la ",
            { to: "contact", text: "page Contact" },
            ".",
          ),
        ],
      },
    ],
  },
}

const en: Record<LegalKey, LegalDocument> = {
  legalNotice: {
    title: "Legal notice",
    description: "Who publishes and hosts ADAF's website, and the rules for reusing its content.",
    sections: [
      {
        heading: "Publisher",
        blocks: [
          p("The website www.adaf-cm.com is published by:"),
          {
            table: {
              rows: [
                [cell("Name"), cell("ADAF – Appropriate Development for Africa Foundation")],
                [
                  cell("Legal status"),
                  cell(
                    "Non-profit association, authorised to operate in Cameroon by Order No. 0336/MINAT/DAF/SDLP/SAC of 30 November 1994 of the Ministry of Territorial Administration (MINAT)",
                  ),
                ],
                [cell("Head office"), cell("P.O. Box 11 646, Nouvelle route Bastos (opposite the World Bank), Yaoundé, Cameroon")],
                [cell("Phone"), cell(phone)],
                [cell("E-mail"), cell(mail)],
                [cell("Publication director"), cell("Mr Évariste Takam, Executive Secretary")],
              ],
            },
          },
        ],
      },
      {
        heading: "Hosting",
        blocks: [
          p("The website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States (vercel.com)."),
          p(
            "Editorial content is managed with a content management system installed on a server rented from Hostinger (hostinger.com), which also provides ADAF's mailbox. Images are stored and delivered by Cloudinary (cloudinary.com).",
          ),
        ],
      },
      {
        heading: "Design and development",
        blocks: [p("The website is designed and developed in-house by ADAF.")],
      },
      {
        heading: "Intellectual property",
        blocks: [
          p(
            "The texts, logos, photographs, graphics and documents published on this website belong to ADAF or its partners, or are used with their authors' permission. Any reproduction, display or distribution, in whole or in part, without ADAF's prior written permission is prohibited, except for short quotations citing the source.",
          ),
          p("Partners' logos belong to their respective owners and are shown only with their consent."),
          p(
            "Photo credits: some illustrations come from the Unsplash and Magnific image libraries, used under their licences. The founder's portrait is by Gilles.papy, published on Wikimedia Commons under the ",
            { href: "https://creativecommons.org/licenses/by-sa/4.0/", text: "CC BY-SA 4.0" },
            " licence, cropped.",
          ),
        ],
      },
      {
        heading: "Links to other websites",
        blocks: [
          p(
            "The website may contain links to third-party websites (partners, social networks). ADAF has no control over these websites and is not responsible for their content or their personal-data practices.",
          ),
        ],
      },
      {
        heading: "Liability",
        blocks: [
          p(
            "ADAF strives to publish accurate, up-to-date information but cannot guarantee that it is free of errors or omissions. Figures are dated and sourced. To report an error, write to ",
            mail,
            ".",
          ),
        ],
      },
      {
        heading: "Personal data and cookies",
        blocks: [
          p(
            "How personal data is processed is described in the ",
            { to: "privacy", text: "Privacy policy" },
            ", and the use of cookies in the ",
            { to: "cookies", text: "Cookie policy" },
            ".",
          ),
        ],
      },
      {
        heading: "Governing law",
        blocks: [
          p(
            "This website and its legal notice are governed by Cameroonian law. Failing an amicable settlement, any dispute will be brought before the competent courts of Yaoundé.",
          ),
        ],
      },
    ],
  },

  privacy: {
    title: "Privacy policy",
    description: "What personal data ADAF's website processes, why, for how long, and how to exercise your rights.",
    sections: [
      {
        heading: "Purpose",
        blocks: [
          p(
            "ADAF takes the privacy of its website's visitors seriously. This policy explains what personal data the website processes, why, for how long, and how to exercise your rights. It applies in accordance with Cameroon's Law No. 2024/017 of 23 December 2024 on the protection of personal data and Law No. 2010/012 of 21 December 2010 on cybersecurity and cybercrime.",
          ),
        ],
      },
      {
        heading: "Data controller",
        blocks: [
          p(
            "ADAF – Appropriate Development for Africa Foundation, P.O. Box 11 646, Nouvelle route Bastos, Yaoundé, Cameroon. Contact for any personal-data question: ",
            mail,
            ".",
          ),
        ],
      },
      {
        heading: "Data processed",
        blocks: [
          p(
            "The website asks you to create no account and processes no payment. Messages and files sent through its forms are e-mailed to ADAF's mailbox: the website itself keeps no copy and does not publish them. It processes only the following data:",
          ),
          {
            table: {
              head: ["When", "Data", "Purpose", "Retention"],
              rows: [
                [
                  cell("You write to us through the contact form"),
                  cell("Name, e-mail address, organisation (optional), subject, message, page language"),
                  cell("Answer your request and follow up on our exchanges"),
                  cell("3 years after the last exchange, then deletion"),
                ],
                [
                  cell("You propose a partnership (Get involved page)"),
                  cell(
                    "Name, e-mail address, phone, city, organisation, type of organisation, role and website (optional), intended contributions, message, presentation document (optional)",
                  ),
                  cell("Study your proposal and answer you"),
                  cell("3 years after the last exchange, then deletion"),
                ],
                [
                  cell("You offer to volunteer (Get involved page)"),
                  cell("Name, e-mail address, phone, city, skills, availability, way of working, message, CV (optional)"),
                  cell("Study your offer and contact you again when a mission fits"),
                  cell("2 years after the last exchange, then deletion"),
                ],
                [
                  cell("You apply to an offer (job, internship, volunteering, call)"),
                  cell(
                    "Name, e-mail address, phone, city, availability date, school (internship) or organisation (call), message, documents the offer asks for (CV, cover letter, degrees, proof of enrolment; for a call: proposal, organisation profile, budget, legal documents)",
                  ),
                  cell("Assess your application for that offer only"),
                  cell("2 years after the recruitment ends, then deletion, unless you are selected"),
                ],
                [
                  cell("You view a map (Contact page, project pages)"),
                  cell("IP address, sent by your browser to OpenStreetMap's servers to load the map tiles"),
                  cell("Display the map"),
                  cell("Under the OpenStreetMap Foundation's policy; ADAF does not receive this data"),
                ],
                [
                  cell("You browse the website"),
                  cell("Anonymous technical performance data: page viewed, browser, device type, operating system, country, network quality, load time"),
                  cell("Measure and improve the website's speed"),
                  cell("Under Vercel's policy; this data cannot identify you"),
                ],
                [
                  cell("You browse the website"),
                  cell("Server logs: IP address, date and time, page requested, browser"),
                  cell("Run the website and protect it against abuse"),
                  cell("Limited period set by the host"),
                ],
              ],
            },
          },
          p(
            "Performance measurement (Vercel Speed Insights) uses no cookie and is linked to no visitor and no IP address. The forms include anti-bot checks that collect no additional data.",
          ),
        ],
      },
      {
        heading: "Legal basis",
        blocks: [
          list(
            "Contact form and proposals (partnership, volunteering): your request, made by sending the message. Share only the information your request needs.",
            "Applications: your consent, given by ticking the box before sending, and the steps prior to a possible contract. You may withdraw your application at any time.",
            "Maps, performance measurement and server logs: ADAF's legitimate interest in showing where it works and in running a fast, secure website.",
          ),
        ],
      },
      {
        heading: "Recipients",
        blocks: [
          p(
            "Your data is intended only for the ADAF staff handling your request or application. It is never sold, rented or transferred for commercial purposes. The following technical providers access it on ADAF's behalf, within the limits of their service:",
          ),
          list(
            "Vercel Inc. (United States): website hosting, processing forms when they are sent, performance measurement;",
            "Hostinger (hostinger.com): ADAF's mailbox, which receives and keeps form messages and their attachments;",
            "Cloudinary (United States): delivery of the website's images;",
            "OpenStreetMap Foundation (United Kingdom): map tiles; it receives the IP address of people who view a map.",
          ),
        ],
      },
      {
        heading: "Transfers outside Cameroon",
        blocks: [
          p(
            "These providers may process data outside Cameroon, in particular in the United States, the United Kingdom and the European Union. ADAF ensures that these transfers are governed in accordance with Law No. 2024/017 and that providers offer appropriate security guarantees.",
          ),
        ],
      },
      {
        heading: "Security",
        blocks: [
          p(
            "The website is available only over an encrypted connection (HTTPS). Access to received messages and to administration tools is restricted to authorised people. As no system is infallible, ADAF undertakes to inform you and the competent authority of any incident affecting your data, as provided by law.",
          ),
        ],
      },
      {
        heading: "Your rights",
        blocks: [
          p(
            "Under the law, you have the right to access, correct and erase your data and to object to its processing, as well as the right to withdraw your consent at any time. To exercise them, write to ",
            mail,
            " or by post to the head office, stating your request. You will receive an answer as soon as possible ",
            "and at the latest within the legal time limit",
            ".",
          ),
          p(
            "If, after contacting us, you believe your rights are not respected, you may refer the matter to Cameroon's personal data protection authority.",
          ),
        ],
      },
      {
        heading: "Minors",
        blocks: [
          p(
            "The website is intended for adults. Minors should not use the forms without the consent of their parents or legal guardians.",
          ),
        ],
      },
      {
        heading: "Changes to this policy",
        blocks: [
          p(
            "This policy may change, in particular when new features are added (online donations, newsletter). The date of the last update appears at the top of the page.",
          ),
        ],
      },
    ],
  },

  terms: {
    title: "Terms of use",
    description: "The rules for using ADAF's website and its forms.",
    sections: [
      {
        heading: "Purpose",
        blocks: [
          p(
            "These terms set out the rules for using www.adaf-cm.com, published by ADAF. By browsing the website, you accept these terms.",
          ),
        ],
      },
      {
        heading: "Access to the website",
        blocks: [
          p(
            "The website is free to use and requires no registration. ADAF strives to keep it available at all times but may interrupt access for maintenance, updates or technical difficulties, without incurring liability.",
          ),
        ],
      },
      {
        heading: "Content",
        blocks: [
          p(
            "Information on the website is provided as general information about ADAF, its projects and its partners. Unless stated otherwise, it is neither an offer nor a contractual commitment. Figures are dated and may change.",
          ),
        ],
      },
      {
        heading: "Use of the forms",
        blocks: [
          p(
            "When you use the contact form or the forms of the Get involved page (proposals and applications), you agree to provide accurate information and not to send:",
          ),
          list(
            "unlawful, abusive, defamatory or discriminatory content;",
            "unsolicited advertising or automated submissions;",
            "other people's personal data without their consent;",
            "files that are not yours or that contain malicious software.",
          ),
          p("ADAF may decline to follow up on messages that break these rules."),
        ],
      },
      {
        heading: "Prohibited conduct",
        blocks: [
          p(
            "It is forbidden to attempt unauthorised access to non-public parts of the website, to disrupt its operation or to extract its content massively by automated means. Such acts may be punished under Cameroon's Law No. 2010/012 of 21 December 2010 on cybersecurity and cybercrime.",
          ),
        ],
      },
      {
        heading: "Intellectual property",
        blocks: [
          p(
            "The website's content is protected. Reusing it is subject to the rules set out in the ",
            { to: "legalNotice", text: "Legal notice" },
            ".",
          ),
        ],
      },
      {
        heading: "Links",
        blocks: [
          p(
            "You may link to the home page or any page of the website, provided the link does not suggest a partnership that does not exist or present ADAF in a misleading way. ADAF is not responsible for the third-party websites the website links to.",
          ),
        ],
      },
      {
        heading: "Liability",
        blocks: [
          p(
            "ADAF cannot be held liable for damage resulting from use of the website that does not comply with these terms, or from an interruption or malfunction beyond its control.",
          ),
        ],
      },
      {
        heading: "Personal data",
        blocks: [p("How your personal data is processed is described in the ", { to: "privacy", text: "Privacy policy" }, ".")],
      },
      {
        heading: "Changes and governing law",
        blocks: [
          p(
            "ADAF may change these terms at any time; the applicable version is the one published on the website. These terms are governed by Cameroonian law. Failing an amicable settlement, any dispute will be brought before the competent courts of Yaoundé.",
          ),
        ],
      },
      {
        heading: "Contact",
        blocks: [p("For any question about these terms: ", mail, " or ", phone, ".")],
      },
    ],
  },

  cookies: {
    title: "Cookie policy",
    description: "Why ADAF's website sets no cookies, and how to manage those of third-party sites.",
    sections: [
      {
        heading: "What is a cookie?",
        blocks: [
          p(
            "A cookie is a small file placed on your computer, phone or tablet when you visit a website. It can, for example, remember a preference, measure the audience or show targeted advertising.",
          ),
        ],
      },
      {
        heading: "Cookies on ADAF's website",
        blocks: [
          p(
            "ADAF's website sets no cookies. It uses no audience-measurement, advertising or social-network cookies. That is why no consent banner is shown.",
          ),
          list(
            "The language (French or English) is chosen through the page address (/fr or /en) and your browser's language, without a cookie.",
            "Performance measurement (Vercel Speed Insights) works without cookies and anonymously.",
            [
              "Maps load their tiles from OpenStreetMap's servers, which receive your IP address (see the ",
              { to: "privacy", text: "Privacy policy" },
              ").",
            ],
          ),
        ],
      },
      {
        heading: "Third-party websites",
        blocks: [
          p(
            "When you follow a link to a third-party website (social networks, partners' websites), that website may set its own cookies under its own policy. ADAF has no control over these cookies.",
          ),
        ],
      },
      {
        heading: "Changes",
        blocks: [
          p(
            "If ADAF later adds a service that sets cookies (for example an embedded video, an online donation tool or audience measurement), this policy will be updated and your consent will be asked before any cookie that the website does not need to work.",
          ),
        ],
      },
      {
        heading: "Managing cookies in your browser",
        blocks: [
          p(
            "You can view, delete or refuse cookies at any time in your browser's settings (Chrome, Firefox, Safari, Edge…), under \"Privacy\" or \"Cookies\".",
          ),
        ],
      },
    ],
  },
  accessibility: {
    title: "Accessibility",
    description:
      "What ADAF does so that everyone can use its website, what still needs work, and how to report a difficulty.",
    sections: [
      {
        heading: "Our commitment",
        blocks: [
          p(
            "ADAF wants everyone to be able to use its website, including people with disabilities. The website aims for level AA of the ",
            { href: WCAG_URL, text: "Web Content Accessibility Guidelines (WCAG) 2.2" },
            ", the international reference published by the W3C.",
          ),
        ],
      },
      {
        heading: "Compliance status",
        blocks: [
          p(
            "The website partially conforms to WCAG 2.2 level AA. It has not yet been fully audited by an external body. This statement will be updated after that audit.",
          ),
        ],
      },
      {
        heading: "What is in place",
        blocks: [
          list(
            "Every page states its language (French or English) and starts with a link that skips straight to the content.",
            "Headings, menus and breadcrumbs structure the pages for keyboard and screen-reader navigation.",
            "The element that has keyboard focus is always visibly marked.",
            "Forms mark required fields, announce errors and tie them to the fields concerned.",
            "Animations stop if you have asked your device to reduce motion.",
            "The maps (ADAF's office, project agencies) come with the same information as text: the address or the list of agencies.",
          ),
        ],
      },
      {
        heading: "How the website is checked",
        blocks: [
          p(
            "Automated tests run every main page of the website, in French and English, through the axe tool (WCAG 2.0, 2.1 and 2.2 rules, levels A and AA). At the last run, on 16 December 2026, they found no serious or critical error.",
          ),
          p(
            "These tests only catch some problems. A full manual check (screen readers, 200% zoom, small screens) and an external audit are planned.",
          ),
        ],
      },
      {
        heading: "Known limitations",
        blocks: [
          list(
            "On the maps, the markers cannot be reached by keyboard or screen reader. The same information is given as text beside the map.",
            "At the top of some pages, text set on a photo is reinforced by a shadow, but its contrast has not been measured over the whole photo.",
          ),
        ],
      },
      {
        heading: "Report a difficulty",
        blocks: [
          p(
            "If you cannot access content or a service on the website, write to ",
            mail,
            " or call ",
            phone,
            ", stating the page and the difficulty. ADAF will reply and provide the information in another form. You can also use the ",
            { to: "contact", text: "Contact page" },
            ".",
          ),
        ],
      },
    ],
  },
}

export const LEGAL: Record<Locale, Record<LegalKey, LegalDocument>> = { fr, en }

/** Words of the legal pages' frame, kept here so the texts and their labels travel together. */
export const LEGAL_UI: Record<
  Locale,
  {
    nav: string
    updated: string
    updatedPending: string
    draftTitle: string
    draft: string
    pending: string
    translation: string | null
  }
> = {
  fr: {
    nav: "Informations légales",
    updated: "Dernière mise à jour :",
    updatedPending: "[date de mise en ligne]",
    draftTitle: "Projet en cours de validation",
    draft:
      "Ce texte est un projet qu'ADAF n'a pas encore validé. Les passages surlignés restent à compléter ou à confirmer.",
    pending: "À compléter ou confirmer par ADAF",
    translation: null,
  },
  en: {
    nav: "Legal information",
    updated: "Last updated:",
    updatedPending: "[launch date]",
    draftTitle: "Draft awaiting validation",
    draft: "This text is a draft ADAF has not validated yet. Highlighted passages are still to be completed or confirmed.",
    pending: "To be completed or confirmed by ADAF",
    translation: "This is a translation. In case of discrepancy, the French version prevails.",
  },
}

/** Every point still waiting for ADAF in the given documents (all by default), in both languages. */
export function pendingPoints(keys: readonly LegalKey[] = LEGAL_KEYS): string[] {
  const found: string[] = []
  const visit = (parts: Inline[]) => {
    for (const part of parts) if (typeof part === "object" && "pending" in part) found.push(part.pending)
  }
  for (const docs of Object.values(LEGAL))
    for (const doc of keys.map((key) => docs[key]))
      for (const section of doc.sections)
        for (const block of section.blocks) {
          if ("p" in block) visit(block.p)
          else if ("list" in block) block.list.forEach(visit)
          else block.table.rows.forEach((row) => row.forEach(visit))
        }
  return found
}

export const isLegalDraft = (key: LegalKey) => LEGAL_REVIEW[key].status === "draft"

/** The documents shown in the footer, the sitemap and the legal pages' own links. */
export const publishedLegalKeys = () => LEGAL_KEYS.filter((key) => !isLegalDraft(key))
