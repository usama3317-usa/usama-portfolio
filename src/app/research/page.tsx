import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FlaskConical, HelpCircle, Layers } from "lucide-react";
import { research } from "@/data/research";
import { getProject } from "@/data/projects";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { ResearchBadge, TechTag } from "@/components/ui/badges";
import { DomainArt } from "@/components/art/project-art";
import { Diagram } from "@/components/diagrams/diagram";

export const metadata: Metadata = {
  title: "Research & Future Development",
  description: "Research directions by Usama Rasheed: AI-CyberTwin hospital digital twin, explainable intrusion detection, AI agent security, autonomous vulnerability verification, attack-path modelling and Android IDS.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  const [lead, ...rest] = research;
  const leadProject = lead.projectSlug ? getProject(lead.projectSlug) : undefined;
  return (
    <>
      <PageHeader
        eyebrow="Research & future development"
        title="Questions I'm working on, kept separate from finished work"
        description="Each item is labelled Research, Proposed, In Progress or Future Direction. None of them is presented as a completed product, and all experiments use synthetic or public data only."
        art={<DomainArt domain="ai" className="block aspect-[16/10] h-auto w-full" />}
      />

      <Section>
        <article id={lead.slug} className="surface-card scroll-mt-24 overflow-hidden rounded-2xl">
          <div className="grid gap-8 p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <ResearchBadge label={lead.label} />
                <span className="text-xs text-ink-3">Final year project</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-ink">{lead.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-2">{lead.summary}</p>
              <h3 className="mt-6 flex items-center gap-2 text-sm font-semibold text-ink">
                <HelpCircle aria-hidden className="size-4 text-accent" /> Research questions
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-2">
                {lead.questions.map((q) => (
                  <li key={q} className="flex gap-2">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                    {q}
                  </li>
                ))}
              </ul>
              {lead.approaches && (
                <>
                  <h3 className="mt-6 flex items-center gap-2 text-sm font-semibold text-ink">
                    <Layers aria-hidden className="size-4 text-accent" /> Approaches under consideration
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {lead.approaches.map((a) => (
                      <li key={a}>
                        <TechTag>{a}</TechTag>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {leadProject && (
                <Link href={`/projects/${leadProject.slug}`} className="mt-7 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  Implemented vs proposed components <ArrowRight aria-hidden className="size-4" />
                </Link>
              )}
            </div>
            <div className="min-w-0">
              <Diagram name="cybertwin" caption="AI-CyberTwin proposed architecture" />
            </div>
          </div>
        </article>

        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {rest.map((r) => (
            <li key={r.slug} id={r.slug} className="surface-card flex scroll-mt-24 flex-col rounded-xl p-6">
              <div className="flex items-center justify-between gap-3">
                <ResearchBadge label={r.label} />
                <FlaskConical aria-hidden className="size-4 text-ink-3" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-ink">{r.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{r.summary}</p>
              <h3 className="mt-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">Open questions</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-ink-2">
                {r.questions.map((q) => (
                  <li key={q} className="flex gap-2">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-violet-400" />
                    {q}
                  </li>
                ))}
              </ul>
              {r.approaches && (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {r.approaches.map((a) => (
                    <li key={a}>
                      <TechTag>{a}</TechTag>
                    </li>
                  ))}
                </ul>
              )}
              {r.projectSlug && (
                <Link href={`/projects/${r.projectSlug}`} className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand">
                  Related project page <ArrowRight aria-hidden className="size-4" />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
