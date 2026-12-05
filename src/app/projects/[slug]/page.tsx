import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CircleDashed, FolderGit2 } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/profile";
import type { ComponentState, Project } from "@/lib/types";
import { Container } from "@/components/ui/container";
import { ClassificationTag, StatusBadge, TechTag } from "@/components/ui/badges";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { Lightbox } from "@/components/ui/lightbox";
import { Diagram } from "@/components/diagrams/diagram";
import { EvidenceGallery } from "@/components/projects/evidence-gallery";
import { CodeBlock } from "@/components/projects/code-block";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectArt } from "@/components/art/project-art";
import { cn, domainOf } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project not found" };
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, type: "article" },
  };
}

/** SVG files are served as-is (the image optimizer does not process them). */
const isVector = (src: string) => src.endsWith(".svg");

/** True when Usama's own diagram image has been added to /public. */
function ownDiagram(p: Project) {
  const src = p.architecture?.image?.src;
  return Boolean(src && fs.existsSync(path.join(process.cwd(), "public", src)));
}

type Block = { id: string; title: string; render: () => React.ReactNode } | null;

function List({ items, tone = "brand" }: { items: string[]; tone?: "brand" | "accent" | "amber" | "muted" }) {
  const dot = { brand: "bg-brand", accent: "bg-accent", amber: "bg-amber-400", muted: "bg-ink-3" }[tone];
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-3 leading-relaxed text-ink-2">
          <span aria-hidden className={cn("mt-2.5 size-1.5 shrink-0 rounded-full", dot)} />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

const stateStyle: Record<ComponentState, string> = {
  Configured: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  Tested: "bg-emerald-700 text-white ring-emerald-700",
  Explored: "bg-violet-50 text-violet-800 ring-violet-200",
  Planned: "bg-slate-50 text-slate-800 ring-slate-200",
  "Not yet integrated": "bg-amber-50 text-amber-800 ring-amber-200",
};

function buildBlocks(p: Project): Block[] {
  return [
    { id: "overview", title: "Overview", render: () => <p className="leading-relaxed text-ink-2">{p.overview}</p> },
    p.problem ? { id: "problem", title: "Problem statement", render: () => <p className="leading-relaxed text-ink-2">{p.problem}</p> } : null,
    p.objectives?.length ? { id: "objectives", title: "Objectives", render: () => <List items={p.objectives!} /> } : null,
    p.environment?.length ? { id: "environment", title: "Environment", render: () => <List items={p.environment!} tone="accent" /> } : null,
    p.architecture
      ? {
          id: "architecture",
          title: "Architecture",
          render: () => (
            <div className="space-y-5">
              <p className="leading-relaxed text-ink-2">{p.architecture!.description}</p>
              {ownDiagram(p) && (
                <figure className="relative overflow-hidden rounded-xl border border-line bg-surface">
                  <Lightbox label={p.architecture!.image!.caption} wide>
                    <Image src={p.architecture!.image!.src} alt={p.architecture!.image!.alt} width={p.architecture!.image!.width} height={p.architecture!.image!.height} unoptimized={isVector(p.architecture!.image!.src)} className="h-auto w-[1800px] max-w-none" sizes="1800px" />
                  </Lightbox>
                  <Image
                    src={p.architecture!.image!.src}
                    alt={p.architecture!.image!.alt}
                    width={p.architecture!.image!.width}
                    height={p.architecture!.image!.height}
                    unoptimized={isVector(p.architecture!.image!.src)}
                    className="h-auto w-full bg-subtle"
                    sizes="(min-width: 1024px) 800px, 100vw"
                  />
                  <figcaption className="flex flex-col gap-2 border-t border-line px-4 py-3 text-sm text-ink-2 sm:flex-row sm:items-center sm:justify-between">
                    <span>{p.architecture!.image!.caption} Select the image to enlarge it.</span>
                    <ClassificationTag value="TECHNICAL ARCHITECTURE DIAGRAM" />
                  </figcaption>
                </figure>
              )}
              {p.architecture!.diagram && (!ownDiagram(p) || p.architecture!.alsoShowDiagram) && <Diagram name={p.architecture!.diagram} />}
            </div>
          ),
        }
      : null,
    {
      id: "technologies",
      title: "Technologies",
      render: () => (
        <div className="flex flex-wrap gap-2">
          {p.technologies.map((t) => (
            <TechTag key={t}>{t}</TechTag>
          ))}
        </div>
      ),
    },
    p.work.length || p.studied?.length
      ? {
          id: "work",
          title: "Actual work performed",
          render: () => (
            <div className="space-y-6">
              {p.work.length > 0 && <List items={p.work} />}
              {p.studied?.length ? (
                <div className="rounded-xl border border-line bg-subtle p-5">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <BookOpen aria-hidden className="size-4 text-ink-3" /> Topics studied (theory, kept separate from practical work)
                  </h3>
                  <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {p.studied.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm text-ink-2">
                        <span aria-hidden className="size-1 rounded-full bg-ink-3" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ),
        }
      : null,
    {
      id: "depth",
      title: "Configuration & implementation depth",
      render: () => (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {p.depth.map((d) => (
              <span key={d} className="rounded-md border border-line-strong bg-elevated px-2.5 py-1 text-xs font-semibold text-ink">
                {d}
              </span>
            ))}
          </div>
          {p.components?.length ? (
            <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line">
              {p.components.map((c) => (
                <li key={c.name} className="flex items-center justify-between gap-4 bg-surface px-4 py-3 text-sm">
                  <span className="text-ink-2">{c.name}</span>
                  <span className={cn("whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset", stateStyle[c.state])}>{c.state}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {p.explainers?.length ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {p.explainers.map((e) => (
                <div key={e.title} className="surface-card rounded-xl p-5">
                  <h3 className="text-[15px] font-semibold text-ink">{e.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{e.body}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ),
    },
    p.codeSamples?.length
      ? {
          id: "commands",
          title: "Configuration & commands",
          render: () => (
            <div className="space-y-4">
              {p.codeSamples!.map((c) => (
                <CodeBlock key={c.title} {...c} />
              ))}
            </div>
          ),
        }
      : null,
    p.testing?.length ? { id: "testing", title: "Testing & verification", render: () => <List items={p.testing!} tone="accent" /> } : null,
    p.results
      ? {
          id: "results",
          title: "Results",
          render: () => (
            <div className="space-y-4">
              <List items={p.results!.items} />
              {p.results!.caveat && (
                <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                  <strong className="font-semibold">Caveat: </strong>
                  {p.results!.caveat}
                </p>
              )}
            </div>
          ),
        }
      : null,
    p.troubleshooting?.length ? { id: "troubleshooting", title: "Troubleshooting", render: () => <List items={p.troubleshooting!} tone="amber" /> } : null,
    p.security?.length ? { id: "security", title: "Security considerations", render: () => <List items={p.security!} /> } : null,
    p.limitations?.length ? { id: "limitations", title: "Limitations", render: () => <List items={p.limitations!} tone="muted" /> } : null,
    p.lessons?.length ? { id: "lessons", title: "Lessons learned", render: () => <List items={p.lessons!} tone="accent" /> } : null,
    p.futureWork?.length ? { id: "future", title: "Future improvements", render: () => <List items={p.futureWork!} tone="muted" /> } : null,
    p.evidence.length && (site.showEvidencePlaceholders || p.evidence.some((e) => e.type !== "placeholder"))
      ? { id: "evidence", title: "Evidence gallery", render: () => <EvidenceGallery items={p.evidence} /> }
      : null,
  ];
}

const DOC_SECTIONS: { key: keyof Project; label: string }[] = [
  { key: "problem", label: "Problem statement" },
  { key: "objectives", label: "Objectives" },
  { key: "environment", label: "Environment" },
  { key: "architecture", label: "Architecture" },
  { key: "testing", label: "Testing" },
  { key: "results", label: "Results" },
  { key: "troubleshooting", label: "Troubleshooting" },
  { key: "lessons", label: "Lessons learned" },
];

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const d = domainOf(p);
  const blocks = buildBlocks(p).filter((b): b is NonNullable<Block> => b !== null);
  const related = (p.related ?? []).map(getProject).filter((x): x is Project => Boolean(x));
  const missing =
    p.status === "Planned"
      ? []
      : DOC_SECTIONS.filter(({ key }) => {
          const v = p[key];
          return v === undefined || (Array.isArray(v) && v.length === 0);
        });

  return (
    <article>
      <header className="relative overflow-hidden border-b border-line bg-subtle">
        <div aria-hidden className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <Container className="relative grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div>
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-3 hover:text-ink">
              <ArrowLeft aria-hidden className="size-4" /> All projects
            </Link>
            <p className={cn("mt-6 text-xs font-semibold uppercase tracking-[0.14em]", d.text)}>{p.domainLabel}</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-[2.5rem] sm:leading-[1.12]">{p.title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-ink-2">{p.tagline}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <StatusBadge status={p.status} />
              {p.statusNote && <span className="text-sm text-ink-3">{p.statusNote}</span>}
            </div>
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-ink-3">Categories</dt>
                <dd className="mt-0.5 font-medium text-ink">{p.categories.join(" · ")}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-ink-3">Depth</dt>
                <dd className="mt-0.5 font-medium text-ink">{p.depth.join(" · ")}</dd>
              </div>
            </dl>
          </div>
          <figure className="relative overflow-hidden rounded-2xl border border-line shadow-lift">
            <ProjectArt project={p} className="block aspect-[16/10] h-auto w-full" />
            <figcaption className="absolute bottom-3 left-3">
              <ClassificationTag value="CONCEPTUAL VISUAL" />
            </figcaption>
          </figure>
        </Container>
      </header>

      <Container className="grid gap-10 py-12 lg:grid-cols-[1fr_17rem] lg:py-16">
        <div className="min-w-0 space-y-12">
          {blocks.map((b, i) => (
            <section key={b.id} id={b.id} aria-labelledby={`${b.id}-h`} className="scroll-mt-24">
              <h2 id={`${b.id}-h`} className="mb-4 flex items-baseline gap-3 text-xl font-semibold text-ink">
                <span aria-hidden className="font-mono text-xs font-medium text-brand">{String(i + 1).padStart(2, "0")}</span>
                {b.title}
              </h2>
              {b.render()}
            </section>
          ))}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="On this page" className="surface-card hidden rounded-xl p-5 lg:block">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">On this page</p>
            <ol className="mt-3 space-y-1.5 text-sm">
              {blocks.map((b) => (
                <li key={b.id}>
                  <a href={`#${b.id}`} className="text-ink-2 hover:text-brand">
                    {b.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="surface-card rounded-xl p-5">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              <FolderGit2 aria-hidden className="size-4" /> Repository
            </p>
            {p.github ? (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
                <GitHubIcon className="size-4" /> View on GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <p className="mt-3 text-sm text-ink-3">No public repository for this project.</p>
            )}
          </div>

          {site.showEvidencePlaceholders && missing.length > 0 && (
            <div className="rounded-xl border border-dashed border-line-strong bg-subtle/60 p-5">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
                <CircleDashed aria-hidden className="size-4" /> Further documentation
              </p>
              <p className="mt-2 text-sm text-ink-2">These sections will be added once written up with evidence:</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {missing.map((m) => (
                  <li key={m.label} className="rounded border border-line bg-surface px-2 py-0.5 text-xs text-ink-2">
                    {m.label}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-h" className="border-t border-line bg-subtle py-14">
          <Container>
            <h2 id="related-h" className="text-xl font-semibold text-ink">
              Related projects
            </h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <ProjectCard project={r} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </article>
  );
}
