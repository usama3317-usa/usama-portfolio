import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectArt } from "@/components/art/project-art";
import { StatusBadge, TechTag } from "@/components/ui/badges";
import { cn, domainOf } from "@/lib/utils";
import type { Project } from "@/lib/types";

/** Lead project: wide card with a large visual. */
function LeadCard({ project }: { project: Project }) {
  const d = domainOf(project);
  return (
    <article className="group surface-card relative grid h-full overflow-hidden rounded-xl transition duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-lift md:grid-cols-[1.1fr_1fr]">
      <div className="relative min-h-52 overflow-hidden border-b border-line md:border-b-0 md:border-r">
        <ProjectArt project={project} decorative className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className={cn("text-[11px] font-semibold uppercase tracking-[0.1em]", d.text)}>{project.domainLabel}</p>
          <StatusBadge status={project.status} />
        </div>
        <h3 className="mt-3 text-xl font-semibold leading-snug text-ink">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">{project.summary}</p>
        <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((t) => (
            <TechTag key={t}>{t}</TechTag>
          ))}
        </div>
        <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-brand transition-all group-hover:gap-1.5">
          View details <ArrowRight aria-hidden className="size-4" />
        </span>
      </div>
    </article>
  );
}

export function FeaturedProjects() {
  const [lead, ...rest] = getFeaturedProjects();
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <li className="md:col-span-2">{lead && <LeadCard project={lead} />}</li>
      {rest.map((p) => (
        <li key={p.slug}>
          <ProjectCard project={p} />
        </li>
      ))}
    </ul>
  );
}
