import Link from "next/link";
import { EditorialPage, Photograph } from "@/components/Editorial";
import { media } from "@/content/site";

export default function NotFound() {
  return (
    <EditorialPage tone="stone">
      <div className="wrap studio-opening">
        <div>
          <p className="label text-accent">404 · Page missing</p>
          <h1 className="display-l my-7">
            A door that
            <br />
            doesn’t open.
          </h1>
          <p className="lead mb-8 text-fg-2">The page you came for couldn’t be found.</p>
          <Link href="/work" className="btn btn-solid">
            Explore the work ↗
          </Link>
          <Link href="/" className="label link-draw ml-6">
            Back home
          </Link>
        </div>
        <Photograph image={media.komorebiNiches} sizes="(min-width: 768px) 30vw, 70vw" eager className="arch aspect-[4/5]" />
      </div>
    </EditorialPage>
  );
}
