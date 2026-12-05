import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { research } from "@/data/research";
import { LevelDot, ResearchBadge } from "@/components/ui/badges";
import { cn, domainStyles } from "@/lib/utils";

export function AboutPreview() {
  const points = [
    "Two years running my own lab, with tools kept on current versions",
    "Authorised vulnerability assessments and web scanning of a few live websites",
    "Cisco switching, routing, VPN and firewall labs in Packet Tracer and GNS3",
    "Currently practising AWS cloud and cloud security",
  ];
  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
      <div>
        <p className="text-lg leading-relaxed text-ink-2">{profile.shortBio}</p>
        <Link href="/about" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2 transition-all">
          More about me <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
      <ul className="surface-card divide-y divide-line rounded-xl">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-3 px-5 py-4 text-sm text-ink-2">
            <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SkillsSnapshot() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {skillCategories.map((c) => (
        <li key={c.id} className="surface-card rounded-xl p-5">
          <div className="flex items-center gap-2">
            <span aria-hidden className={cn("h-3.5 w-1 rounded-full", domainStyles[c.domain].bar)} />
            <h3 className="text-[15px] font-semibold text-ink">{c.title}</h3>
          </div>
          <ul className="mt-4 space-y-2">
            {c.skills.slice(0, 5).map((s) => (
              <li key={s.name} className="flex items-center gap-2 text-sm text-ink-2">
                <LevelDot level={s.level} />
                <span className="truncate">{s.name}</span>
              </li>
            ))}
          </ul>
          <Link href={`/skills#${c.id}`} className="mt-4 inline-block text-xs font-semibold text-ink-3 hover:text-ink">
            +{Math.max(c.skills.length - 5, 0)} more
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ResearchSnapshot() {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {research.slice(0, 3).map((r) => (
        <li key={r.slug} className="surface-card flex flex-col rounded-xl p-5">
          <ResearchBadge label={r.label} />
          <h3 className="mt-3 text-[16px] font-semibold leading-snug text-ink">{r.title}</h3>
          <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-ink-2">{r.summary}</p>
          <Link href={`/research#${r.slug}`} className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand">
            Read more <ArrowRight aria-hidden className="size-4" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
