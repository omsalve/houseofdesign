import { EditorialPage, Photograph } from "@/components/Editorial";
import { EnquiryForm } from "@/components/EnquiryForm";
import { media, site } from "@/content/site";

export const metadata = {
  title: "Start a project · House of Design",
  description: "Tell Dhanshree and Mahek about your home or workplace in Mumbai, Pune or Akola.",
};

export default function ContactPage() {
  return (
    <EditorialPage active="/contact" tone="stone">
      <div className="wrap contact-layout">
        <header>
          <p className="label text-accent">Project enquiries</p>
          <h1 data-split className="display-l mt-6">
            Tell us about
            <br />
            <i>your space.</i>
          </h1>
          <p className="lead mt-6 max-w-[36ch] text-fg-2">
            A whole home, a corner that needs attention, or a place to work. We’d love to hear what you have in mind.
          </p>
          <div className="my-8 max-w-[28rem]">
            <Photograph
              image={media.studioTable}
              sizes="(min-width: 768px) 35vw, 100vw"
              eager
              className="aspect-[2/1]"
              caption={`At the studio · ${site.studioCity}`}
            />
          </div>
          <address className="flex flex-col items-start gap-2 text-sm not-italic">
            <a className="link-draw break-all" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="link-draw" href={site.phoneHref}>
              {site.phoneDisplay}
            </a>
            <a className="label link-draw mt-2 text-accent" href={site.whatsapp}>
              Chat on WhatsApp ↗
            </a>
          </address>
        </header>
        <section aria-labelledby="brief-title" className="border-t border-line pt-6">
          <h2 id="brief-title" className="heading-2 mb-9">
            Your project brief
          </h2>
          <EnquiryForm />
        </section>
      </div>
    </EditorialPage>
  );
}
