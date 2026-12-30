import Link from "next/link";
import { EditorialPage, PageTurn, SectionHeading } from "@/components/Editorial";
import { ArrowUpRight } from "@/components/Icons";
import { Media } from "@/components/Media";
import { notes } from "@/content/site";

export const metadata = {
  title: "Notes from site · House of Design",
  description: "Short reads on colour, light, materials and the small decisions that shape a room.",
};

export default function JournalPage() {
  const [first, ...rest] = notes;
  return (
    <EditorialPage active="/journal" tone="stone">
      <SectionHeading
        label="The studio journal"
        title="Notes from site."
        description="Things we notice with a tape measure in one hand and a cup of chai in the other."
      />
      <div className="wrap">
        <Link href={`/journal/${first.slug}`} className="journal-feature group">
          <div className="relative min-h-64 overflow-hidden md:min-h-[25rem]">
            <Media
              image={first.image}
              eager
              sizes="(min-width: 768px) 62vw, 100vw"
              className="absolute inset-0"
              imgClassName="editorial-zoom"
            />
          </div>
          <div className="flex flex-col justify-center p-[clamp(2rem,4vw,4rem)]">
            <span className="label text-clay-light">Featured note · {first.theme}</span>
            <h2 className="heading-2 mt-5">{first.title}</h2>
            <p className="mt-6 max-w-[35ch] leading-relaxed text-paper/80">{first.standfirst}</p>
            <span className="label mt-10 inline-flex items-center gap-3">
              Read the note <ArrowUpRight />
            </span>
          </div>
        </Link>
        <div className="journal-grid mt-16">
          {rest.map((n) => (
            <Link key={n.slug} href={`/journal/${n.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Media
                  image={n.image}
                  sizes="(min-width: 900px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="absolute inset-0"
                  imgClassName="editorial-zoom"
                />
              </div>
              <p className="label mt-5 text-accent">{n.theme}</p>
              <h2 className="mt-2 font-serif text-[clamp(1.6rem,2.5vw,2.4rem)] leading-tight">{n.title}</h2>
            </Link>
          ))}
        </div>
      </div>
      <PageTurn label="From the archive" title="Step inside the projects." href="/work" />
    </EditorialPage>
  );
}
