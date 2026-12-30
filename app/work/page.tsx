import { EditorialPage, PageTurn, SectionHeading } from "@/components/Editorial";
import { ProjectIndex } from "@/components/ProjectIndex";

export const metadata = {
  title: "Selected work · House of Design",
  description: "Explore the studio’s homes and workplaces through photographs, palettes and details.",
};

export default function WorkPage() {
  return (
    <EditorialPage active="/work">
      <SectionHeading
        label="Project archive"
        title="Selected work."
        description="From a pool of light above a bed to the first view of a reception, a closer look at the spaces we make."
      />
      <ProjectIndex />
      <PageTurn label="Have a space in mind?" title="Tell us about your project." href="/contact" />
    </EditorialPage>
  );
}
