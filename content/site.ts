/**
 * Single source of truth for brand facts, contact details and imagery.
 *
 * Facts marked CONFIRMED come from the studio's Instagram bio and current website
 * (see docs/instagram-and-current-site.md). Copy is authored; replace it with the
 * founders' own words once the questionnaire answers arrive.
 *
 * Images: interim photos are the studio's own, taken from houseofdesignstudios.com.
 * MEDIA_BASE points at the old site until the files are copied into
 * public/images/hod/ (same file names); then set MEDIA_BASE to "/images/hod".
 */

export const MEDIA_BASE = "https://www.houseofdesignstudios.com/images";

const img = (path: string) => `${MEDIA_BASE}/${path.split("/").map(encodeURIComponent).join("/")}`;

export type Img = { src: string; alt: string; width: number; height: number };

export const media = {
  founders: { src: img("BAD01269.jpg"), alt: "Dhanshree and Mahek, founders of House of Design, in their studio", width: 1080, height: 1616 },
  studio: { src: img("slider/sliderbanner.jpg"), alt: "The House of Design studio in Thane: white arches, lit shelves and the HOUSE OF DESIGN monogram", width: 1280, height: 720 },
  studioTable: { src: img("Commercial-Projects/Office3.jpg"), alt: "Meeting table in the House of Design studio, in front of the arched shelves", width: 1280, height: 720 },
  komorebiMoon: { src: img("House1/Bed3d-min.jpg"), alt: "Komorebi: terracotta bedroom with a backlit moon panel behind the bed", width: 6000, height: 4000 },
  komorebiMoon2: { src: img("House1/Bed3c-min.jpg"), alt: "Komorebi: terracotta bed and arched headboard wall in warm light", width: 5539, height: 3693 },
  komorebiSage: { src: img("House1/Bed1b-min.JPG"), alt: "Komorebi: sage and teal bedroom with an arched wardrobe niche", width: 6000, height: 4000 },
  komorebiDining: { src: img("House1/Dining-min.jpg"), alt: "Komorebi: dining nook with a red arched display niche", width: 5827, height: 3885 },
  komorebiNiches: { src: img("House1/BAD00786.jpg"), alt: "Komorebi: wall of arched terracotta niches with brass objects", width: 1080, height: 1616 },
  noirLiving: { src: img("House2/Living1a-min.jpg"), alt: "Atelier Noir: living room with a dark stone feature wall and curved sofa", width: 1616, height: 1080 },
  noirLiving2: { src: img("House2/Living1c-min.jpg"), alt: "Atelier Noir: curved sofa and walnut coffee table against dark stone", width: 1616, height: 1080 },
  noirBed: { src: img("House2/Bed1c-min.jpg"), alt: "Atelier Noir: bedroom with a tufted headboard and walnut panelling", width: 1080, height: 1616 },
  noirNiche: { src: img("House2/BAD00885-min.jpg"), alt: "Atelier Noir: backlit circular niche", width: 1080, height: 1616 },
  house3Living: { src: img("House3/Living Room 1.jpg"), alt: "House 3: arched alcoves and a burnt-orange sofa", width: 1280, height: 719 },
  house3Wide: { src: img("House3/Living Room 1c.jpg"), alt: "House 3: wide view of the living room with arched windows", width: 4000, height: 1484 },
  house3Living2: { src: img("House3/Living Room 1a.jpg"), alt: "House 3: living room with soft white walls and orange armchairs", width: 1280, height: 720 },
  work1: { src: img("Commercial-Projects/48.jpg"), alt: "Commercial project: reception in light wood and white", width: 1024, height: 750 },
  work2: { src: img("Commercial-Projects/27.jpg"), alt: "Commercial project: open office with a green moss wall", width: 1024, height: 750 },
  work3: { src: img("Commercial-Projects/49.jpg"), alt: "Commercial project: waiting area with wood panelling", width: 1024, height: 750 },
  pooja: { src: img("Residential-Projects/Living-Room/22.jpg"), alt: "Backlit pooja niche with a carved idol", width: 746, height: 1024 },
} satisfies Record<string, Img>;

export const site = {
  name: "House of Design",
  legalName: "House of Design Studio",
  founders: [
    { name: "Dhanshree", handle: "dhanshree_bhansali" },
    { name: "Mahek", handle: "ohmyhek" },
  ],
  studioCity: "Thane, Mumbai",
  cities: ["Mumbai", "Pune", "Akola"],
  email: "houseofdesignstudio7@gmail.com",
  phoneDisplay: "+91 79776 26270",
  phoneHref: "tel:+917977626270",
  whatsapp: "https://wa.me/917977626270",
  instagram: "https://www.instagram.com/houseofdesignstudio/",
  threads: "https://www.threads.com/@houseofdesignstudio",
  /** CONFIRMED: website ("5 years", "35+ completed projects"), Instagram bio ("3+ cities"). */
  stats: { years: 5, projects: 35, cities: 3 },
} as const;

export type Project = {
  slug: string;
  name: string;
  kind: string;
  line: string;
  lead: Img;
  details: Img[];
};

/** CONFIRMED names and photo sets (old site: House1 = Komorebi, House2 = Atelier Noir). Lines are authored from the photos. */
export const projects: Project[] = [
  {
    slug: "komorebi",
    name: "Komorebi",
    kind: "Residence",
    line: "Terracotta, sage and a backlit moon over the bed. A home that glows at golden hour.",
    lead: media.komorebiMoon,
    details: [media.komorebiNiches, media.komorebiSage],
  },
  {
    slug: "atelier-noir",
    name: "Atelier Noir",
    kind: "Residence",
    line: "Dark stone, soft curves and walnut. A moodier, quieter kind of calm.",
    lead: media.noirLiving,
    details: [media.noirBed, media.noirLiving2],
  },
  {
    slug: "house-3",
    name: "House 3",
    kind: "Residence",
    line: "Arched alcoves, a burnt-orange sofa and walls that hold the light.",
    lead: media.house3Living,
    details: [media.house3Living2, media.house3Wide],
  },
  {
    slug: "workplaces",
    name: "Workplaces",
    kind: "Commercial",
    line: "Offices and receptions that carry a brand and still feel good at six in the evening.",
    lead: media.work2,
    details: [media.work1, media.work3],
  },
];

/** Steps condensed from the old site's eight. Photos are paired by mood, not taken at that stage. */
export const process = [
  { title: "Consultation", body: "We listen first: how you live, what you love, and what you want to spend.", image: media.studioTable },
  { title: "Concept", body: "Moodboards, layouts and 3D views, so you can walk through the room before anything is built.", image: media.house3Living2 },
  { title: "Detailed planning", body: "Every material, finish and measurement drawn up, so the site runs to plan.", image: media.noirNiche },
  { title: "Execution", body: "We source materials, manage the craftspeople and keep you updated at every stage.", image: media.work3 },
  { title: "Styling & reveal", body: "Furniture placed, lights on, cushions plumped. Then the room is yours.", image: media.komorebiSage },
] as const;

/** Paraphrased from recurring topics on the studio's Instagram tips reels. Photos are paired by mood. */
export const notes = [
  { title: "Proportion matters more than size", image: media.house3Wide },
  { title: "One deliberate accent, not ten", image: media.komorebiNiches },
  { title: "Light has a colour temperature", image: media.noirNiche },
  { title: "Know your walls before you plan", image: media.house3Living },
  { title: "What hotel rooms get right", image: media.noirBed },
  { title: "Small spaces, done properly", image: media.komorebiDining },
] as const;
