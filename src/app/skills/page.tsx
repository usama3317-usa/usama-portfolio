import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Brain, Cloud, Code, Eye, Network, ShieldCheck, Sparkles, Terminal, Wrench } from "lucide-react";
import { skillCategories, SKILL_LEVELS } from "@/data/skills";
import { SKILL_LEVEL_LIST } from "@/lib/types";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { LevelDot } from "@/components/ui/badges";
import { cn, levelStyles } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Technical Skills",
  description:
    "Skills across cybersecurity, SOC, networking, AWS cloud and cloud security, Linux, tools, programming and machine learning, labelled Hands-on, Practical Lab, Working Knowledge, Learning or Research / Exploration.",
  alternates: { canonical: "/skills" },
};

const ICONS: Record<string, typeof ShieldCheck> = {
  cybersecurity: ShieldCheck,
  soc: Eye,
  networking: Network,
  cloud: Cloud,
  linux: Terminal,
  tools: Wrench,
  programming: Code,
  ai: Brain,
};

const ORDER = SKILL_LEVEL_LIST;

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Technical skills"
        title="What I can do today, and what I'm still learning"
        description="Skills are grouped by how I've actually used them, not by self-rated percentages. Where a skill is backed by a project, it links to it."
      >
        <ul className="flex flex-wrap gap-2" aria-label="Skill level legend">
          {SKILL_LEVELS.map((l) => (
            <li key={l.level} className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold", levelStyles[l.level].chip)} title={l.description}>
              <LevelDot level={l.level} /> {l.level}
            </li>
          ))}
        </ul>
      </PageHeader>

      <nav aria-label="Skill categories" className="sticky top-16 z-30 border-b border-line bg-white/95 backdrop-blur">
        <ul className="mx-auto flex w-full max-w-6xl gap-1 overflow-x-auto px-5 py-2 sm:px-8">
          {skillCategories.map((c) => (
            <li key={c.id} className="shrink-0">
              <a href={`#${c.id}`} className="block rounded-md px-3 py-1.5 text-sm font-medium text-ink-2 hover:bg-elevated hover:text-ink">
                {c.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section>
        <div className="space-y-8">
          {skillCategories.map((cat) => {
            const Icon = ICONS[cat.id] ?? ShieldCheck;
            const isNew = cat.id === "cloud";
            return (
              <section
                key={cat.id}
                id={cat.id}
                aria-labelledby={`${cat.id}-h`}
                className={cn("surface-card scroll-mt-32 rounded-2xl p-6 sm:p-8", isNew && "!border-brand/40")}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <div>
                      <h2 id={`${cat.id}-h`} className="flex flex-wrap items-center gap-2 text-xl font-semibold text-ink">
                        {cat.title}
                        {isNew && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-brand/15 px-2 py-0.5 text-[11px] font-semibold text-brand ring-1 ring-inset ring-brand/30">
                            <Sparkles aria-hidden className="size-3" /> Current focus
                          </span>
                        )}
                      </h2>
                      <p className="mt-1 text-sm text-ink-2">{cat.description}</p>
                    </div>
                  </div>
                  <p className="text-xs text-ink-3">{cat.skills.length} skills</p>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {ORDER.map((level) => {
                    const skills = cat.skills.filter((s) => s.level === level);
                    if (skills.length === 0) return null;
                    return (
                      <div key={level}>
                        <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-3">
                          <LevelDot level={level} /> {level}
                        </h3>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {skills.map((s) => (
                            <li key={s.name}>
                              {s.evidence ? (
                                <Link
                                  href={`/projects/${s.evidence}`}
                                  className={cn("inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-sm font-medium underline-offset-2 hover:underline", levelStyles[level].chip)}
                                  title="See related project"
                                >
                                  {s.name}
                                  <ArrowUpRight aria-hidden className="size-3.5 opacity-60" />
                                </Link>
                              ) : (
                                <span className={cn("inline-flex rounded-md border px-2.5 py-1 text-sm font-medium", levelStyles[level].chip)}>{s.name}</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
        <p className="mt-8 text-sm text-ink-3">
          Levels are self-assessed and deliberately conservative. Skills marked with an arrow link to the project that demonstrates them.
        </p>
      </Section>
    </>
  );
}
