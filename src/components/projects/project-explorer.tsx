"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, SearchX, X } from "lucide-react";
import type { Project, ProjectCategory, ProjectStatus } from "@/lib/types";
import { PROJECT_CATEGORIES, PROJECT_STATUSES } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

const ALL = "All";

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialCategory = params.get("category");
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState<ProjectCategory | typeof ALL>(
    PROJECT_CATEGORIES.includes(initialCategory as ProjectCategory) ? (initialCategory as ProjectCategory) : ALL,
  );
  const [status, setStatus] = useState<ProjectStatus | typeof ALL>(ALL);

  const counts = useMemo(() => {
    const c = new Map<string, number>();
    for (const p of projects) for (const cat of p.categories) c.set(cat, (c.get(cat) ?? 0) + 1);
    return c;
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== ALL && !p.categories.includes(category)) return false;
      if (status !== ALL && p.status !== status) return false;
      if (!q) return true;
      const hay = [p.title, p.tagline, p.summary, p.domainLabel, p.status, ...p.technologies, ...p.categories]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((term) => hay.includes(term));
    });
  }, [projects, query, category, status]);

  function selectCategory(c: ProjectCategory | typeof ALL) {
    setCategory(c);
    const next = new URLSearchParams(params.toString());
    if (c === ALL) next.delete("category");
    else next.set("category", c);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function reset() {
    setQuery("");
    setStatus(ALL);
    selectCategory(ALL);
  }

  const active = query || category !== ALL || status !== ALL;

  return (
    <div>
      <div className="surface-card rounded-xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">Search projects</span>
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-3" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, tool or topic, e.g. Wazuh, VLAN, XGBoost"
              className="h-11 w-full rounded-lg border border-line-strong bg-subtle pl-10 pr-3 text-sm text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </label>
          <label className="sm:w-60">
            <span className="sr-only">Filter by status</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ProjectStatus | typeof ALL)}
              className="h-11 w-full rounded-lg border border-line-strong bg-subtle px-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            >
              <option value={ALL}>All statuses</option>
              {PROJECT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {[ALL, ...PROJECT_CATEGORIES].map((c) => {
            const selected = category === c;
            const n = c === ALL ? projects.length : (counts.get(c) ?? 0);
            if (c !== ALL && n === 0) return null;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={selected}
                onClick={() => selectCategory(c as ProjectCategory | typeof ALL)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  selected
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-subtle text-ink-2 hover:border-line-strong hover:text-ink",
                )}
              >
                {c}
                <span className={cn("text-[10px]", selected ? "text-emerald-100" : "text-ink-3")}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-ink-3" aria-live="polite">
        <p>
          Showing <strong className="text-ink">{filtered.length}</strong> of {projects.length} projects
        </p>
        {active && (
          <button type="button" onClick={reset} className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
            <X aria-hidden className="size-3.5" /> Clear filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 flex flex-col items-center rounded-xl border border-dashed border-line-strong bg-surface px-6 py-14 text-center">
          <SearchX aria-hidden className="size-8 text-ink-3" />
          <p className="mt-3 font-semibold text-ink">No projects match these filters</p>
          <p className="mt-1 max-w-sm text-sm text-ink-2">Try a broader search term, another category or a different status.</p>
          <button type="button" onClick={reset} className="mt-5 rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink hover:bg-subtle">
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
