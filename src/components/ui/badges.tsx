import type { ProjectStatus, ResearchLabel, SkillLevel, VisualClassification } from "@/lib/types";
import { cn, levelStyles, researchLabelStyles, statusStyles } from "@/lib/utils";

export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const s = statusStyles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset",
        s.badge,
        className,
      )}
      title={s.description}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", s.dot)} />
      {status}
    </span>
  );
}

export function ResearchBadge({ label }: { label: ResearchLabel }) {
  return (
    <span className={cn("inline-flex items-center self-start whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset", researchLabelStyles[label])}>
      {label}
    </span>
  );
}

export function TechTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-line bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink-2">
      {children}
    </span>
  );
}

export function LevelDot({ level }: { level: SkillLevel }) {
  return <span aria-hidden className={cn("inline-block size-2 shrink-0 rounded-full", levelStyles[level].dot)} />;
}

export function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-2", className)}>
      {children}
    </span>
  );
}

/** Small label stating what kind of visual the viewer is looking at. */
export function ClassificationTag({ value, className }: { value: VisualClassification; className?: string }) {
  const tone =
    value === "ACTUAL PROJECT EVIDENCE"
      ? "text-emerald-800 border-emerald-200 bg-emerald-50"
      : value === "TECHNICAL ARCHITECTURE DIAGRAM"
        ? "text-cyan-800 border-cyan-200 bg-cyan-50"
        : value === "PLACEHOLDER — EVIDENCE REQUIRED"
          ? "text-amber-800 border-amber-200 bg-amber-50"
          : "text-ink-3 border-line-strong";
  return (
    <span className={cn("inline-flex shrink-0 items-center whitespace-nowrap rounded border bg-white/90 px-1.5 py-0.5 font-mono text-[9.5px] font-medium tracking-wider backdrop-blur", tone, className)}>
      {value}
    </span>
  );
}
