/**
 * One photo per "Why choose us" reason on the About page, in the CMS order of
 * the reasons (the CMS has no image field for them). Files live in
 * public/images/about/. Sources are kept for the record (Magnific / Unsplash
 * licences); they are not shown on the site. A reason past the end of this
 * list simply has no photo.
 */
export interface ReasonPhoto {
  src: string
  author: string
  sourceUrl: string
}

const MAGNIFIC = "https://www.magnific.com/free-photo/"

export const WHY_PHOTOS: ReasonPhoto[] = [
  // 30 years of local development and field expertise
  {
    src: "/images/about/why-1.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}medium-shot-smiley-man-picking-cocoa-beans_19673454.htm`,
  },
  // Programmes adapted to communities' real needs
  {
    src: "/images/about/why-2.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}study-group-african-people_20147960.htm`,
  },
  // Lasting results through inclusive, participatory methods
  {
    src: "/images/about/why-3.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}happy-women-holding-hands-close-up_13948934.htm`,
  },
  // Lasting solutions carried by local leadership
  {
    src: "/images/about/why-4.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}medium-shot-senior-black-woman-posing_39425645.htm`,
  },
  // A network of strong institutional partners
  {
    src: "/images/about/why-5.jpg",
    author: "Cytonn Photography (Unsplash)",
    sourceUrl: "https://unsplash.com/photos/n95VMLxqM2I",
  },
]
