import type { CertificationStatus, Domain, Project, ProjectStatus, ResearchLabel, SkillLevel } from "./types";

/** Tiny className joiner (no extra dependency needed). */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Status styles. Emphasis decreases from Completed → Planned so that
 * finished work visibly outranks exploration on every card.
 */
export const statusStyles: Record<ProjectStatus, { badge: string; dot: string; description: string }> = {
  "Completed Project": {
    badge: "bg-emerald-700 text-white ring-emerald-700",
    dot: "bg-white",
    description: "Finished, with reported results.",
  },
  "Hands-on Lab": {
    badge: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    dot: "bg-emerald-500",
    description: "Built and run by me in a lab environment.",
  },
  "Academic Project": {
    badge: "bg-sky-50 text-sky-800 ring-sky-200",
    dot: "bg-sky-500",
    description: "Completed as part of my degree.",
  },
  "Prototype / Report": {
    badge: "bg-cyan-50 text-cyan-800 ring-cyan-200",
    dot: "bg-cyan-500",
    description: "Working prototype or written report.",
  },
  "In Progress": {
    badge: "bg-amber-50 text-amber-800 ring-amber-200",
    dot: "bg-amber-500",
    description: "Actively being built; parts are unfinished.",
  },
  "Research / Exploration": {
    badge: "bg-violet-50 text-violet-800 ring-violet-200",
    dot: "bg-violet-500",
    description: "Explored or researched; not a finished build.",
  },
  Planned: {
    badge: "bg-slate-100 text-slate-700 ring-slate-300",
    dot: "bg-slate-500",
    description: "Not started yet.",
  },
};

export const levelStyles: Record<SkillLevel, { chip: string; dot: string }> = {
  "Hands-on": { chip: "border-emerald-200 bg-emerald-50 text-emerald-900", dot: "bg-emerald-500" },
  "Practical Lab": { chip: "border-teal-200 bg-teal-50 text-teal-900", dot: "bg-teal-500" },
  "Working Knowledge": { chip: "border-cyan-200 bg-cyan-50 text-cyan-900", dot: "bg-cyan-500" },
  Learning: { chip: "border-amber-200 bg-amber-50 text-amber-900", dot: "bg-amber-500" },
  "Research / Exploration": { chip: "border-violet-200 bg-violet-50 text-violet-900", dot: "bg-violet-500" },
};

export const certStatusStyles: Record<CertificationStatus, string> = {
  Completed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  "In progress": "bg-amber-50 text-amber-800 ring-amber-200",
  Training: "bg-cyan-50 text-cyan-800 ring-cyan-200",
};

export const researchLabelStyles: Record<ResearchLabel, string> = {
  "In Progress": "bg-amber-50 text-amber-800 ring-amber-200",
  Research: "bg-violet-50 text-violet-800 ring-violet-200",
  Proposed: "bg-cyan-50 text-cyan-800 ring-cyan-200",
  "Future Direction": "bg-slate-100 text-slate-700 ring-slate-300",
};

/** One colour per domain so each discipline is recognisable at a glance. Hex values are used by SVG art. */
export const domainStyles: Record<Domain, { label: string; text: string; bar: string; soft: string; hex: string; hex2: string }> = {
  security: { label: "Cybersecurity", text: "text-d-security", bar: "bg-d-security", soft: "bg-emerald-50 text-d-security", hex: "#059669", hex2: "#0891b2" },
  soc: { label: "SOC & Blue Team", text: "text-d-soc", bar: "bg-d-soc", soft: "bg-teal-50 text-d-soc", hex: "#0d9488", hex2: "#059669" },
  network: { label: "Networking", text: "text-d-network", bar: "bg-d-network", soft: "bg-cyan-50 text-d-network", hex: "#0891b2", hex2: "#059669" },
  cloud: { label: "Cloud & Infrastructure", text: "text-d-cloud", bar: "bg-d-cloud", soft: "bg-blue-50 text-d-cloud", hex: "#2563eb", hex2: "#0891b2" },
  linux: { label: "Linux & Virtualization", text: "text-d-linux", bar: "bg-d-linux", soft: "bg-slate-50 text-d-linux", hex: "#475569", hex2: "#059669" },
  ai: { label: "AI & Security Research", text: "text-d-ai", bar: "bg-d-ai", soft: "bg-violet-50 text-d-ai", hex: "#7c3aed", hex2: "#0891b2" },
  software: { label: "Software & Automation", text: "text-d-software", bar: "bg-d-software", soft: "bg-amber-50 text-d-software", hex: "#d97706", hex2: "#0891b2" },
};

export function domainOf(p: Project) {
  return domainStyles[p.domain];
}
