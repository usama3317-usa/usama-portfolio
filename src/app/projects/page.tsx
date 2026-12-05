import type { Metadata } from "next";
import { Suspense } from "react";
import { projects } from "@/data/projects";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { research } from "@/data/research";
import { PROJECT_STATUSES } from "@/lib/types";
import { statusStyles } from "@/lib/utils";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { ResearchBadge, StatusBadge } from "@/components/ui/badges";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { ProjectCard } from "@/components/projects/project-card";

export const metadata: Metadata = {
  title: "Projects & Labs",
  description:
    "Searchable list of cybersecurity, SOC, networking, AWS cloud, Linux, AI research and software projects and labs, each with an honest status label.",
  alternates: { canonical: "/projects" },
};

function StaticFallback() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <li key={p.slug}>
          <ProjectCard project={p} headingLevel="h2" />
        </li>
      ))}
    </ul>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects & labs"
        title="Technical projects, labs and research"
        description="Filter by area or status, or search for a tool. Status labels separate finished work from labs, prototypes, research and plans."
      >
        <details className="group max-w-3xl rounded-xl border border-line bg-surface/80 p-4 backdrop-blur text-sm">
          <summary className="cursor-pointer font-semibold text-ink marker:text-ink-3">What do the status labels mean?</summary>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2">
            {PROJECT_STATUSES.map((s) => (
              <div key={s} className="flex items-start gap-3">
                <dt className="shrink-0">
                  <StatusBadge status={s} />
                </dt>
                <dd className="pt-1 text-ink-2">{statusStyles[s].description}</dd>
              </div>
            ))}
          </dl>
        </details>
      </PageHeader>

      <Section>
        <Suspense fallback={<StaticFallback />}>
          <ProjectExplorer projects={projects} />
        </Suspense>
      </Section>

      <Section tone="surface">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-ink">Research & future development</h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-2">Proposals and research directions. None of these is presented as a finished product.</p>
          </div>
          <Link href="/research" className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
            Research page <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {research.map((r) => (
            <li key={r.slug}>
              <Link href={`/research#${r.slug}`} className="flex h-full items-center justify-between gap-3 rounded-lg border border-dashed border-line-strong bg-canvas px-4 py-3 hover:border-ink-3">
                <span className="text-sm font-medium text-ink">{r.title}</span>
                <ResearchBadge label={r.label} />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
