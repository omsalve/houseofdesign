/**
 * Single source of truth for brand facts, contact details and imagery.
 *
 * Facts marked CONFIRMED come from the studio's Instagram bio and current website
 * (see docs/instagram-and-current-site.md). Copy is authored; replace it with the
 * founders' own words once the questionnaire answers arrive.
 *
 * Studio photographs are local WebP editions of the existing project imagery.
 */

export type Img = { src: string; alt: string; width: number; height: number };

export const media = {
  materials: { src: "/images/hod/material-study.webp", alt: "Terracotta, fluted walnut, linen and veined stone laid out in window light", width: 1000, height: 1333 },
  founders: { src: "/images/hod/founders.webp", alt: "Dhanshree and Mahek, founders of House of Design, in their studio", width: 1080, height: 1616 },
  studio: { src: "/images/hod/studio.webp", alt: "The House of Design studio in Thane: white arches, lit shelves and the HOUSE OF DESIGN monogram", width: 1280, height: 720 },
  studioTable: { src: "/images/hod/studioTable.webp", alt: "Meeting table in the House of Design studio, in front of the arched shelves", width: 1280, height: 720 },
  komorebiMoon: { src: "/images/hod/komorebiMoon.webp", alt: "Komorebi: terracotta bedroom with a backlit moon panel behind the bed", width: 1800, height: 1200 },
  komorebiMoon2: { src: "/images/hod/komorebiMoon2.webp", alt: "Komorebi: terracotta bed and arched headboard wall in warm light", width: 1800, height: 1200 },
  komorebiSage: { src: "/images/hod/komorebiSage.webp", alt: "Komorebi: sage and teal bedroom with an arched wardrobe niche", width: 1800, height: 1200 },
  komorebiDining: { src: "/images/hod/komorebiDining.webp", alt: "Komorebi: dining nook with a red arched display niche", width: 1800, height: 1200 },
  komorebiNiches: { src: "/images/hod/komorebiNiches.webp", alt: "Komorebi: wall of arched terracotta niches with brass objects", width: 1080, height: 1616 },
  noirLiving: { src: "/images/hod/noirLiving.webp", alt: "Atelier Noir: living room with a dark stone feature wall and curved sofa", width: 1616, height: 1080 },
  noirLiving2: { src: "/images/hod/noirLiving2.webp", alt: "Atelier Noir: curved sofa and walnut coffee table against dark stone", width: 1616, height: 1080 },
  noirBed: { src: "/images/hod/noirBed.webp", alt: "Atelier Noir: bedroom with a tufted headboard and walnut panelling", width: 1080, height: 1616 },
  noirNiche: { src: "/images/hod/noirNiche.webp", alt: "Atelier Noir: backlit circular niche", width: 1080, height: 1616 },
  house3Living: { src: "/images/hod/house3Living.webp", alt: "House 3: arched alcoves and a burnt-orange sofa", width: 1280, height: 719 },
  house3Wide: { src: "/images/hod/house3Wide.webp", alt: "House 3: wide view of the living room with arched windows", width: 1800, height: 668 },
  house3Living2: { src: "/images/hod/house3Living2.webp", alt: "House 3: living room with soft white walls and orange armchairs", width: 1280, height: 720 },
  work1: { src: "/images/hod/work1.webp", alt: "Commercial project: reception in light wood and white", width: 1024, height: 750 },
  work2: { src: "/images/hod/work2.webp", alt: "Commercial project: open office with a green moss wall", width: 1024, height: 750 },
  work3: { src: "/images/hod/work3.webp", alt: "Commercial project: waiting area with wood panelling", width: 1024, height: 750 },
  pooja: { src: "/images/hod/pooja.webp", alt: "Backlit pooja niche with a carved idol", width: 746, height: 1024 },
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
  kind: "Residence" | "Commercial";
  line: string;
  palette: string[];
  heading: string;
  story: string;
  captions: [string, string];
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
    palette: ["Terracotta", "Sage", "Brass"],
    heading: "An arch in three moods.",
    story: "In the bedroom, a disc of light floats just above the pillows. Elsewhere the same curve becomes a shelf for a brass vessel, then a quiet opening in a sage wardrobe. Repeating the shape gives each room a little familiarity, even as the colours change.",
    captions: ["Small objects find a home inside the clay niches.", "A cooler shade of the same idea in the bedroom."],
    lead: media.komorebiMoon,
    details: [media.komorebiNiches, media.komorebiSage],
  },
  {
    slug: "atelier-noir",
    name: "Atelier Noir",
    kind: "Residence",
    line: "Dark stone, soft curves and walnut. A moodier, quieter kind of calm.",
    palette: ["Walnut", "Dark stone", "Warm linen"],
    heading: "Making room for shadow.",
    story: "A deep stone wall gives the pale sofa a crisp outline. Follow the curve of its back and the room softens again, from the rounded table edge to the folds of the upholstery. In the bedroom, closely spaced timber panels bring that contrast down to the scale of a hand.",
    captions: ["Timber and upholstery meet behind the pillows.", "A low table leaves the long sweep of the sofa in view."],
    lead: media.noirLiving,
    details: [media.noirBed, media.noirLiving2],
  },
  {
    slug: "house-3",
    name: "House 3",
    kind: "Residence",
    line: "Arched alcoves, a burnt-orange sofa and walls that hold the light.",
    palette: ["Burnt orange", "Chalk", "Pale timber"],
    heading: "One good colour.",
    story: "Seen from the doorway, the seating reads as a single warm shape against the pale walls. The arches draw the eye up, leaving the floor free for conversation. Moving around the room changes which curve frames the view.",
    captions: ["A closer look at the seating and its soft edges.", "From across the room, the arches set the rhythm."],
    lead: media.house3Living,
    details: [media.house3Living2, media.house3Wide],
  },
  {
    slug: "workplaces",
    name: "Workplaces",
    kind: "Commercial",
    line: "Offices and receptions that carry a brand and still feel good at six in the evening.",
    palette: ["Light oak tones", "Leaf green", "Soft white"],
    heading: "From arrival to the working day.",
    story: "At reception, a sweep of timber gives a visitor a clear place to stop. Beyond it, the green wall brings a softer surface into the working floor. These studies look at the moments between the desk and the door, where a short conversation needs a little room.",
    captions: ["Light timber gives the reception desk a clear outline.", "A quieter corner for the few minutes before a meeting."],
    lead: media.work2,
    details: [media.work1, media.work3],
  },
];

/** Steps condensed from the old site's eight. Photos are paired by mood, not taken at that stage. */
export const projectStages = [
  { title: "Consultation", body: "We listen first: how you live, what you love, and what you want to spend.", image: media.studioTable },
  { title: "Concept", body: "Moodboards, layouts and 3D views, so you can walk through the room before anything is built.", image: media.house3Living2 },
  { title: "Detailed planning", body: "Every material, finish and measurement drawn up, so the site runs to plan.", image: media.noirNiche },
  { title: "Execution", body: "We source materials, manage the craftspeople and keep you updated at every stage.", image: media.work3 },
  { title: "Styling & reveal", body: "Furniture placed, lights on, cushions plumped. Then the room is yours.", image: media.komorebiSage },
] as const;

/** Paraphrased from recurring topics on the studio's Instagram tips reels. Photos are paired by mood. */
export const notes = [
  {
    slug: "proportion-and-scale", title: "Proportion matters more than size", theme: "Space planning", image: media.house3Wide, project: "house-3",
    standfirst: "A sofa can fit on the drawing and still feel a little too loud in the room.",
    paragraphs: [
      "Start with the view from the door. A low arm lets you see past a sofa. A taller back in the same place can turn the whole room into a corridor. The footprint on the plan is identical, but the experience of arriving is quite different.",
      "Mark the corners of a piece with tape, then use boxes to stand in for its height. Walk in with a bag, sit down, and ask someone to pass behind you. Those few minutes tell you more about the scale than a measurement on its own.",
    ],
    takeaway: "Test the height as well as the footprint.",
  },
  {
    slug: "one-deliberate-accent", title: "One deliberate accent, not ten", theme: "Colour", image: media.komorebiNiches, project: "komorebi",
    standfirst: "Give your favourite colour a place where you will actually notice it.",
    paragraphs: [
      "The inside of a niche is a lovely place for a strong colour. Its edges contain the paint, and the wall around it gives your eye a pause. A pale ceramic bowl or a worn brass vessel gains a clear silhouette against that small field of colour.",
      "Before choosing the paint, put a large swatch behind the object you mean to display. Leave it there through breakfast and into the evening. If that corner still catches your eye when the lamps come on, you have found a good place to start.",
    ],
    takeaway: "Try your swatch with the object that will live in front of it.",
  },
  {
    slug: "the-colour-of-light", title: "Light has a colour temperature", theme: "Lighting", image: media.noirNiche, project: "atelier-noir",
    standfirst: "Choose the lamp and the wall finish in the same sitting.",
    paragraphs: [
      "A stone sample near the window can look quite different under the shelf light at dinner. Cream can turn yellow, while pale timber can lose the warmth that drew you to it in the first place.",
      "Hold the finish in its intended position. A vertical wall catches light differently from a sample laid flat on a table. Look at it once in daylight and once with only the lamps you expect to use at night. Make that second visit before signing off the palette.",
    ],
    takeaway: "Keep one evening free to look at your samples.",
  },
  {
    slug: "read-the-walls", title: "Know your walls before you plan", theme: "Site notes", image: media.house3Living, project: "house-3",
    standfirst: "Before the first furniture sketch, make a drawing of what is already there.",
    paragraphs: [
      "Start with switches, sockets, skirting and the sweep of each door. Add the window sill and the spot where the curtains gather when open. These small interruptions decide where a cabinet can sit and whether its drawers will open comfortably.",
      "Photograph each wall straight on and keep the photographs beside the measured plan. The radiator, ledge or box you barely notice in person has a way of becoming very important the day a piece of furniture arrives.",
    ],
    takeaway: "Draw the door open before drawing the cabinet beside it.",
  },
  {
    slug: "the-bedside-test", title: "What hotel rooms get right", theme: "Everyday rituals", image: media.noirBed, project: "atelier-noir",
    standfirst: "A good bedside starts with what you can reach in the dark.",
    paragraphs: [
      "Think through the last two minutes of your day. Where do the book and glasses land? Can you put down a glass of water while the phone is charging? A bedside surface earns its place through these ordinary movements.",
      "Sit against the pillows before settling on a light position. Hold a book where you naturally read and check where your shoulder casts a shadow. That simple rehearsal makes the conversation about switches and lamps much easier.",
    ],
    takeaway: "Plan the bedside from the pillow.",
  },
  {
    slug: "small-spaces", title: "Small spaces, done properly", theme: "Space planning", image: media.komorebiDining, project: "komorebi",
    standfirst: "A dining nook works best when the route past it stays easy.",
    paragraphs: [
      "In a compact flat, the dining table often shares a route with the kitchen. Pull a chair back as if someone has just finished eating. The space behind that chair is the true edge of the dining area.",
      "Try a bench against the wall or a table with a softened corner on the busy side. Leave room for the things that happen between meals too, from a school bag dropped on the seat to a long conversation over the last cup of chai.",
    ],
    takeaway: "Measure the room with someone sitting in it.",
  },
] as const;

// Concept pieces for the optional catalogue. Enable once the studio approves the range.
export const collectionEnabled = process.env.NEXT_PUBLIC_SHOW_COLLECTION === "true";
export const objects = [
  { slug: "flute-table", name: "Flute side table", kind: "Furniture", material: "Walnut", finish: "Oiled timber", image: { src: "/images/hod/flute-table.webp", alt: "Round walnut table on a fluted drum pedestal", width: 508, height: 1024 }, body: "A small landing place for a book and a cup. The flutes gather shadow around the base while the top stays smooth beneath the hand." },
  { slug: "clay-lamp", name: "Dusk table lamp", kind: "Lighting", material: "Terracotta & linen", finish: "Unglazed clay", image: { src: "/images/hod/clay-lamp.webp", alt: "Ochre terracotta table lamp with a linen shade", width: 508, height: 1024 }, body: "A slender clay foot carries a wide linen shade. Its gentle silhouette belongs on a bedside ledge or at the quiet end of a console." },
  { slug: "stone-bowl", name: "Sill bowl", kind: "Objects", material: "Travertine", finish: "Honed stone", image: { src: "/images/hod/stone-bowl.webp", alt: "Shallow travertine bowl with a finely carved rim", width: 508, height: 1024 }, body: "A thin lip gives a solid piece of stone a surprisingly light outline. A dish for keys by the door, or simply for the changing light on a sill." },
] as const;

export const navigation = [
  { href: "/studio", label: "Studio" },
  { href: "/work", label: "Work" },
  { href: "/journal", label: "Notes" },
  ...(collectionEnabled ? [{ href: "/collection", label: "Collection" }] : []),
];
