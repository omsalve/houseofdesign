import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialPage, PageTurn, Photograph } from "@/components/Editorial";
import { projects } from "@/content/site";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

async function getProject(params: PageProps<"/work/[slug]">["params"]) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const project = await getProject(params);
  return { title: `${project.name} · House of Design`, description: project.line };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const p = await getProject(params);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <EditorialPage active="/work" tone="ink">
      <header className="wrap editorial-heading">
        <Link href="/work" className="label link-draw text-accent">
          ← All work
        </Link>
        <div className="mt-7 flex flex-wrap items-baseline justify-between gap-4">
          <h1 data-split className="display-xl">
            {p.name}
          </h1>
          <span className="label text-fg-2">{p.kind} · Interiors</span>
        </div>
      </header>
      <div className="wrap">
        <Photograph image={p.lead} sizes="100vw" eager className="aspect-[4/3] md:aspect-[2.15/1]" />
      </div>
      <section className="wrap editorial-spread" data-tone="stone">
        <aside>
          <p className="label text-accent">Material palette</p>
          <ul className="mt-5">
            {p.palette.map((m) => (
              <li key={m} className="border-t border-line py-2 text-fg-2">
                {m}
              </li>
            ))}
          </ul>
        </aside>
        <div>
          <h2 data-split className="display-l">
            {p.heading}
          </h2>
          <p className="lead mt-6 max-w-[55ch] text-fg-2">{p.story}</p>
        </div>
      </section>
      <div className="wrap grid items-end gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-[6vw]">
        {p.details.map((photo, i) => (
          <Photograph
            key={photo.src}
            image={photo}
            caption={p.captions[i]}
            sizes="(min-width: 768px) 48vw, 100vw"
            className={i === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}
          />
        ))}
      </div>
      <PageTurn label="Next project" title={next.name} href={`/work/${next.slug}`} />
    </EditorialPage>
  );
}
