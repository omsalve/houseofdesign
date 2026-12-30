import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialPage, PageTurn, Photograph } from "@/components/Editorial";
import { notes, projects } from "@/content/site";

export const generateStaticParams = () => notes.map(({ slug }) => ({ slug }));

async function getNote(params: PageProps<"/journal/[slug]">["params"]) {
  const { slug } = await params;
  return notes.find((n) => n.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">) {
  const n = await getNote(params);
  return { title: `${n.title} · Studio notes`, description: n.standfirst };
}

export default async function NotePage({ params }: PageProps<"/journal/[slug]">) {
  const n = await getNote(params);
  const project = projects.find((p) => p.slug === n.project)!;
  const next = notes[(notes.indexOf(n) + 1) % notes.length];
  return (
    <EditorialPage active="/journal">
      <article className="wrap">
        <header className="editorial-heading mx-auto max-w-[55rem] text-center">
          <Link href="/journal" className="label link-draw text-accent">
            ← Studio notes
          </Link>
          <h1 data-split className="display-l mt-8">
            {n.title}.
          </h1>
          <p className="lead mx-auto mt-6 max-w-[44ch] text-fg-2">{n.standfirst}</p>
          <p className="label mt-8 text-accent">{n.theme} · House of Design</p>
        </header>
        <div className="journal-reading">
          <Photograph
            image={n.image}
            eager
            sizes="(min-width: 768px) 40vw, 100vw"
            className={n.image.height > n.image.width ? "aspect-[4/5]" : "aspect-[4/3]"}
            caption={project.name}
          />
          <div className="max-w-[56ch]">
            {n.paragraphs.map((p) => (
              <p key={p} className="lead mb-5 text-fg-2">
                {p}
              </p>
            ))}
            <blockquote className="my-9 border-l-2 border-clay pl-6 font-serif text-3xl italic leading-tight">{n.takeaway}</blockquote>
            <Link className="label link-draw text-accent" href={`/work/${project.slug}`}>
              Inside {project.name} ↗
            </Link>
          </div>
        </div>
      </article>
      <PageTurn label="Next studio note" title={next.title} href={`/journal/${next.slug}`} />
    </EditorialPage>
  );
}
