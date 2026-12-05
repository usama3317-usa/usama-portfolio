import { domainArt, projectArt } from "@/data/art-specs";
import type { Domain, Project } from "@/lib/types";
import { domainStyles } from "@/lib/utils";
import { ArtCanvas } from "./art-canvas";

/** Topic visual for a project (CONCEPTUAL VISUAL). Falls back to the domain illustration. */
export function ProjectArt({ project, className, decorative }: { project: Project; className?: string; decorative?: boolean }) {
  const spec = projectArt[project.slug] ?? domainArt[project.domain];
  const d = domainStyles[project.domain];
  return <ArtCanvas spec={spec} seed={project.slug} color={d.hex} color2={d.hex2} className={className} decorative={decorative} />;
}

/** Domain illustration (CONCEPTUAL VISUAL). */
export function DomainArt({ domain, className, decorative }: { domain: Domain; className?: string; decorative?: boolean }) {
  const d = domainStyles[domain];
  return <ArtCanvas spec={domainArt[domain]} seed={`domain-${domain}`} color={d.hex} color2={d.hex2} className={className} decorative={decorative} />;
}
