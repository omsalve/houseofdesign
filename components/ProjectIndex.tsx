"use client";

import { useState } from "react";
import Link from "next/link";
import { projects, type Project } from "@/content/site";
import { Media } from "./Media";
import { ArrowUpRight } from "./Icons";

const filters = ["All projects", "Residence", "Commercial"] as const;

export function ProjectIndex() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All projects");
  const visible = projects.filter((p) => filter === "All projects" || p.kind === filter);
  return (
    <section className="wrap" aria-label="Project archive">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-line py-3">
        <div role="group" aria-label="Filter by project type" className="flex flex-wrap gap-x-5">
          {filters.map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className="archive-filter">
              {f === "Residence" ? "Residential" : f}
            </button>
          ))}
        </div>
        <span aria-live="polite" className="text-sm text-fg-3">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="project-grid">
        {visible.map((p, i) => (
          <ProjectCard key={p.slug} project={p} eager={i === 0} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, eager }: { project: Project; eager: boolean }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div data-cursor="View" className="project-cover relative overflow-hidden">
        <Media
          image={project.lead}
          eager={eager}
          sizes="(min-width: 768px) 58vw, 100vw"
          className="absolute inset-0"
          imgClassName="editorial-zoom"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-3">
        <div>
          <p className="label text-accent">{project.kind}</p>
          <h2 className="heading-2 mt-2">{project.name}</h2>
        </div>
        <ArrowUpRight className="mt-2 size-5! text-accent" />
      </div>
    </Link>
  );
}
