import Link from "next/link";
import { EditorialPage, PageTurn, Photograph } from "@/components/Editorial";
import { media, projectStages, site } from "@/content/site";

export const metadata = {
  title: "The studio · House of Design",
  description: "Meet Dhanshree and Mahek, the two friends behind House of Design, and follow a project from conversation to handover.",
};

export default function StudioPage() {
  return (
    <EditorialPage active="/studio" tone="stone">
      <header className="wrap studio-opening">
        <div>
          <p className="label text-accent">The studio · Thane, Mumbai</p>
          <h1 data-split className="display-xl my-7">
            Two friends,
            <br />
            <i>one studio.</i>
          </h1>
          <p className="lead max-w-[36ch] text-fg-2">
            We’re Dhanshree and Mahek. We design homes and workplaces together, from the first pencil line to the day you turn the key.
          </p>
          <a href="#process" className="label link-draw mt-8 inline-block text-accent">
            How we work ↓
          </a>
        </div>
        <Photograph
          image={media.founders}
          eager
          sizes="(min-width: 768px) 35vw, 78vw"
          className="arch aspect-[4/5] [&_img]:object-[50%_25%]"
          caption="Dhanshree & Mahek, in the Thane studio."
        />
      </header>
      <section
        data-tone="paper"
        className="wrap grid items-center gap-10 border-t border-line py-[var(--section)] md:grid-cols-2 md:gap-[10vw]"
      >
        <Photograph
          image={media.materials}
          sizes="(min-width: 768px) 45vw, 100vw"
          className="aspect-[5/6]"
          caption="A palette study in clay, walnut, linen and stone."
        />
        <div>
          <p className="label text-accent">At the worktable</p>
          <h2 data-split className="display-l mt-6">
            A room begins with a habit.
          </h2>
          <p className="lead mt-7 text-fg-2">
            Where do you leave your keys? Which chair catches the morning sun? These are the things we want to hear before we open a sample
            book.
          </p>
          <p className="mt-5 leading-relaxed text-fg-2">
            For us, affordable luxury starts with choosing where the detail matters. It might be the timber you touch every day, space for a
            bigger dining table, or a lamp that makes a favourite corner feel finished.
          </p>
          <Link href="/work" className="label link-draw mt-8 inline-block text-accent">
            Explore our work ↗
          </Link>
        </div>
      </section>
      <section id="process" className="wrap editorial-spread scroll-mt-20 border-t border-line">
        <div>
          <p className="label text-accent">Our process</p>
          <h2 data-split className="heading-2 mt-5">
            From first visit to final styling.
          </h2>
        </div>
        <div>
          {projectStages.map((s, i) => (
            <details key={s.title} className="stage" open={i === 0}>
              <summary>
                <span className="label text-accent">0{i + 1}</span>
                <span>{s.title}</span>
                <span className="stage-toggle" aria-hidden />
              </summary>
              <p>{s.body}</p>
            </details>
          ))}
        </div>
      </section>
      <PageTurn label={site.cities.join(" · ")} title="Come over for chai." href="/contact" />
    </EditorialPage>
  );
}
