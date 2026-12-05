import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import type { Domain, Project, ProjectCategory } from "@/lib/types";
import { PageHeader } from "@/components/ui/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { LevelDot } from "@/components/ui/badges";
import { DomainArt } from "@/components/art/project-art";
import { ProjectCard } from "@/components/projects/project-card";
import { cn, levelStyles } from "@/lib/utils";

const STATUS_RANK: Record<Project["status"], number> = {
  "Completed Project": 0,
  "Hands-on Lab": 1,
  "Academic Project": 2,
  "Prototype / Report": 3,
  "In Progress": 4,
  "Research / Exploration": 5,
  Planned: 6,
};

export interface DomainPageConfig {
  eyebrow: string;
  title: string;
  description: string;
  domain: Domain;
  categories: ProjectCategory[];
  skillIds: string[];
  focus: { title: string; body: string }[];
  note?: string;
}

export function DomainPage({ c }: { c: DomainPageConfig }) {
  const list = projects
    .filter((p) => p.categories.some((cat) => c.categories.includes(cat)))
    .sort((a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status]);
  const skills = skillCategories.filter((s) => c.skillIds.includes(s.id));
  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={c.title} description={c.description} art={<DomainArt domain={c.domain} className="block aspect-[16/10] h-auto w-full" />}>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/projects?category=${encodeURIComponent(c.categories[0])}`}>
            Filter all projects <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact me
          </ButtonLink>
        </div>
      </PageHeader>

      <Section>
        <SectionHeading eyebrow="Focus" title="What I work on in this area" />
        <ul className="grid gap-4 md:grid-cols-3">
          {c.focus.map((f) => (
            <li key={f.title} className="surface-card rounded-xl p-6">
              <h3 className="text-base font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{f.body}</p>
            </li>
          ))}
        </ul>
        {c.note && <p className="mt-6 max-w-3xl rounded-lg border border-line bg-subtle px-4 py-3 text-sm leading-relaxed text-ink-3">{c.note}</p>}
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow="Projects & labs"
          title={`${list.length} documented items`}
          description="Sorted by status: completed and hands-on work first, research and plans last."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading eyebrow="Skills" title="Related skills" />
        <div className="grid gap-5 md:grid-cols-2">
          {skills.map((s) => (
            <div key={s.id} className="surface-card rounded-xl p-6">
              <h3 className="text-base font-semibold text-ink">{s.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.skills.map((k) => (
                  <li key={k.name}>
                    {k.evidence ? (
                      <Link href={`/projects/${k.evidence}`} className={cn("inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[13px] font-medium hover:underline", levelStyles[k.level].chip)} title={k.level}>
                        <LevelDot level={k.level} /> {k.name}
                        <ArrowUpRight aria-hidden className="size-3 opacity-60" />
                      </Link>
                    ) : (
                      <span className={cn("inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[13px] font-medium", levelStyles[k.level].chip)} title={k.level}>
                        <LevelDot level={k.level} /> {k.name}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link href="/skills" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand">
          All skills and level definitions <ArrowRight aria-hidden className="size-4" />
        </Link>
      </Section>
    </>
  );
}
