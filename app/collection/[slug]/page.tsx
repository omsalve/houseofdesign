import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialPage, PageTurn, Photograph } from "@/components/Editorial";
import { collectionEnabled, objects } from "@/content/site";

export const generateStaticParams = () => objects.map(({ slug }) => ({ slug }));

async function getObject(params: PageProps<"/collection/[slug]">["params"]) {
  if (!collectionEnabled) notFound();
  const { slug } = await params;
  return objects.find((o) => o.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/collection/[slug]">) {
  const o = await getObject(params);
  return { title: `${o.name} · House of Design`, description: o.body };
}

export default async function ObjectPage({ params }: PageProps<"/collection/[slug]">) {
  const o = await getObject(params);
  return (
    <EditorialPage active="/collection" tone="stone">
      <article className="wrap studio-opening">
        <div>
          <Link href="/collection" className="label link-draw text-accent">
            ← The collection
          </Link>
          <h1 data-split className="display-l my-7">
            {o.name}
          </h1>
          <p className="lead max-w-[38ch] text-fg-2">{o.body}</p>
          <dl className="my-8 max-w-md">
            {[
              ["Material", o.material],
              ["Finish", o.finish],
              ["Edition", "Concept study"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-t border-line py-3">
                <dt className="label text-accent">{k}</dt>
                <dd className="text-sm">{v}</dd>
              </div>
            ))}
          </dl>
          <Link href="/contact" className="btn btn-line">
            Enquire about a piece ↗
          </Link>
        </div>
        <Photograph image={o.image} eager sizes="(min-width: 768px) 35vw, 90vw" className="aspect-[2/3]" />
      </article>
      <PageTurn label="Object studies" title="Browse the collection." href="/collection" />
    </EditorialPage>
  );
}
