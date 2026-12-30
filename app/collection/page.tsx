import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialPage, PageTurn, SectionHeading } from "@/components/Editorial";
import { Media } from "@/components/Media";
import { collectionEnabled, objects } from "@/content/site";

export const metadata = {
  title: "The collection · House of Design",
  description: "A studio study of small pieces in walnut, terracotta and stone.",
};

export default function CollectionPage() {
  if (!collectionEnabled) notFound();
  return (
    <EditorialPage active="/collection" tone="stone">
      <SectionHeading
        label="The collection · Concept studies"
        title="Objects for living."
        description="Three studies in material and proportion, imagined for the quieter corners of a home."
      />
      <div className="wrap grid gap-10 sm:grid-cols-3">
        {objects.map((o) => (
          <Link key={o.slug} href={`/collection/${o.slug}`} className="group">
            <div className="relative aspect-[2/3] overflow-hidden">
              <Media
                image={o.image}
                eager
                sizes="(min-width: 640px) 30vw, 100vw"
                className="absolute inset-0"
                imgClassName="editorial-zoom"
              />
            </div>
            <p className="label mt-5 text-accent">{o.kind}</p>
            <h2 className="mt-2 font-serif text-3xl">{o.name}</h2>
          </Link>
        ))}
      </div>
      <PageTurn label="Studio enquiries" title="Talk to us about a piece." href="/contact" />
    </EditorialPage>
  );
}
