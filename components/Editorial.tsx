import type { ReactNode } from "react";
import Link from "next/link";
import type { Img } from "@/content/site";
import { ArrowRight } from "./Icons";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Media } from "./Media";
import { PageMotion } from "./motion/PageMotion";

export function EditorialPage({
  active,
  children,
  tone = "paper",
}: {
  active?: string;
  children: ReactNode;
  tone?: "paper" | "stone" | "ink";
}) {
  return (
    <div data-page className="editorial">
      <Header interior active={active} />
      <main id="main" data-tone={tone} className="pt-[4.75rem]">
        {children}
      </main>
      <Footer />
      <PageMotion />
    </div>
  );
}

export function SectionHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return (
    <header className="wrap editorial-heading">
      <p className="label text-accent">{label}</p>
      <div className="mt-6 grid gap-5 md:grid-cols-[1.5fr_1fr] md:items-end md:gap-16">
        <h1 data-split className="display-xl">
          {title}
        </h1>
        <p className="lead max-w-[40ch] text-fg-2 md:justify-self-end">{description}</p>
      </div>
    </header>
  );
}

export function Photograph({
  image,
  caption,
  sizes,
  eager = false,
  className = "aspect-[4/3]",
}: {
  image: Img;
  caption?: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <figure>
      <div data-clip={!eager || undefined} className={`relative overflow-hidden ${className}`}>
        <Media image={image} sizes={sizes} eager={eager} className="absolute inset-0" />
      </div>
      {caption && <figcaption className="mt-3 text-sm text-fg-2">{caption}</figcaption>}
    </figure>
  );
}

export function PageTurn({ label, title, href }: { label: string; title: string; href: string }) {
  return (
    <aside className="wrap py-[clamp(4rem,8vw,8rem)]">
      <Link href={href} className="group flex items-end justify-between gap-6 border-t border-line pt-8">
        <div>
          <span className="label text-accent">{label}</span>
          <p className="heading-2 mt-4">{title}</p>
        </div>
        <ArrowRight className="mb-2 h-5! w-10! text-accent transition-transform group-hover:translate-x-1" />
      </Link>
    </aside>
  );
}
