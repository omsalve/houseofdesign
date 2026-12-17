import type { Metadata, Viewport } from "next";
import { Lato, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Cursor } from "@/components/motion/Cursor";

const serif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "House of Design · Interior design studio, Mumbai",
  description:
    "Affordable luxury, designed by two best friends. House of Design is an interior design studio in Thane, Mumbai, designing homes and workplaces across Mumbai, Pune and Akola.",
};

export const viewport: Viewport = {
  themeColor: "#24201e",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const CONTRACT = `
THESIS: The studio's own arch, lit from inside, is the opening frame; scrolling opens it into the room. Refuses the stock interior-studio hero (full-bleed slider plus centred caps).
OWN-WORLD: One page tone that blends section to section (ink, paper, clay once for the motto, ink, stone, paper, ink, deep). Clay #8f553f accent on light, clay-light #d4a189 on dark. Source Serif 4 display, Lato body and tracked labels. Square controls; the arch is the only curve.
STORY: Two best friends -> affordable luxury -> four projects -> how they work -> notes from site -> come over.
FIRST VIEWPORT: Ink field; centred arch window onto the Komorebi bedroom; "luxury," left, "made livable." right; meta and "Start your project" bottom-left.
FORM: Brief-pinned (Atelier Noua structure, questionnaire tokens); no concept roll.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-svh">
        <div hidden dangerouslySetInnerHTML={{ __html: `<!--${CONTRACT}-->` }} />
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
        <a href="#main" className="sr-only z-[80] bg-paper px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
