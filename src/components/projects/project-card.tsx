import Link from "next/link";
import { ArrowRight, Camera, ImageOff } from "lucide-react";
import type { Project } from "@/lib/types";
import { StatusBadge, TechTag } from "@/components/ui/badges";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ProjectArt } from "@/components/art/project-art";
import { cn, domainOf } from "@/lib/utils";

export function evidenceCount(p: Project) {
  return p.evidence.filter((e) => e.type !== "placeholder").length;
}

/**
 * Project card. Emphasis follows status: exploration and planned work get a muted, smaller visual
 * so finished labs and projects always read as the stronger items.
 */
export function ProjectCard({ project, headingLevel = "h3", compact }: { project: Project; headingLevel?: "h2" | "h3"; compact?: boolean }) {
  const H = headingLevel;
  const evidence = evidenceCount(project);
  const d = domainOf(project);
  const muted = project.status === "Research / Exploration" || project.status === "Planned";
  return (
    <article className="group surface-card relative flex h-full flex-col overflow-hidden rounded-xl transition duration-300 ease-out hover:-translate-y-1 hover:border-line-strong hover:shadow-lift">
      {!compact && (
        <div className={cn("relative overflow-hidden border-b border-line", muted ? "aspect-[16/6]" : "aspect-[16/8]")}>
          <ProjectArt project={project} decorative className={cn("h-full w-full transition duration-500 group-hover:scale-[1.03]", muted && "opacity-70 saturate-50")} />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <p className={cn("text-[11px] font-semibold uppercase tracking-[0.1em]", d.text)}>{project.domainLabel}</p>
          <StatusBadge status={project.status} />
        </div>
        <H className="mt-3 text-[17px] font-semibold leading-snug tracking-tight text-ink">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none">
            {project.title}
          </Link>
        </H>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-2">{project.summary}</p>
        <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((t) => (
            <TechTag key={t}>{t}</TechTag>
          ))}
          {project.technologies.length > 4 && <TechTag>+{project.technologies.length - 4}</TechTag>}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-xs text-ink-3">
          <span className="inline-flex items-center gap-1.5">
            {evidence > 0 ? (
              <>
                <Camera aria-hidden className="size-3.5" /> {evidence} evidence item{evidence > 1 ? "s" : ""}
              </>
            ) : (
              <>
                <ImageOff aria-hidden className="size-3.5" /> Evidence pending
              </>
            )}
            {project.github && (
              <span className="ml-2 inline-flex items-center gap-1">
                <GitHubIcon className="size-3.5" /> Repo
              </span>
            )}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-brand transition-all group-hover:gap-1.5">
            View details <ArrowRight aria-hidden className="size-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
