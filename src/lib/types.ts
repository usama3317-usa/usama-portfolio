/**
 * Content model for the portfolio.
 * All site content lives in src/data/*.ts and is typed against these interfaces,
 * so adding a project, a skill or a certification never requires touching a component.
 *
 * This file must contain types and constants only (no imports with side effects):
 * scripts/generate-docs.mjs imports the data files directly with Node.
 */

/* ───────────────────────────── Project status ───────────────────────────── */

export const PROJECT_STATUSES = [
  "Completed Project",
  "Hands-on Lab",
  "Academic Project",
  "Prototype / Report",
  "In Progress",
  "Research / Exploration",
  "Planned",
] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

/** How deep the work went. A project can have several. */
export const DEPTHS = [
  "Studied",
  "Practiced",
  "Configured",
  "Tested",
  "Developed",
  "Troubleshot",
  "Proposed",
  "Planned",
] as const;
export type Depth = (typeof DEPTHS)[number];

export type Priority = "Featured" | "High" | "Standard" | "Supporting";

/* ───────────────────────────── Taxonomy ───────────────────────────── */

export const PROJECT_CATEGORIES = [
  "Cybersecurity",
  "SOC / Blue Team",
  "Networking",
  "Cloud / AWS",
  "Linux / Infrastructure",
  "AI / Security Research",
  "Software / Automation",
  "Academic Projects",
  "Research",
] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

/** Top-level domains used for colour coding and the domain pages. */
export type Domain = "security" | "soc" | "network" | "cloud" | "linux" | "ai" | "software";

/* ───────────────────────────── Visuals ───────────────────────────── */

/** Exact visual classifications required by the brief. */
export const VISUAL_CLASSIFICATIONS = [
  "AI-GENERATED ILLUSTRATION",
  "TECHNICAL ARCHITECTURE DIAGRAM",
  "ACTUAL PROJECT EVIDENCE",
  "CONCEPTUAL VISUAL",
  "PLACEHOLDER — EVIDENCE REQUIRED",
] as const;
export type VisualClassification = (typeof VISUAL_CLASSIFICATIONS)[number];

/** Keys of the SVG architecture diagrams in src/components/diagrams/registry.tsx */
export type DiagramKey =
  | "enterprise-lan"
  | "ipsec-vpn"
  | "asa-firewall"
  | "wazuh-lab"
  | "vmware-lab"
  | "hospital-network"
  | "aws-alb"
  | "aws-ec2-apache"
  | "s3-crr"
  | "phishx-pipeline"
  | "uptime-monitor"
  | "packet-visualizer"
  | "cybertwin"
  | "lambda-pipeline";

export type EvidenceKind =
  | "Network topology"
  | "GNS3 screenshot"
  | "Packet Tracer screenshot"
  | "Cisco CLI output"
  | "Wazuh dashboard"
  | "Splunk search"
  | "AWS console screenshot"
  | "CloudWatch logs"
  | "Linux terminal"
  | "Burp Suite evidence"
  | "Wireshark capture"
  | "ML evaluation graph"
  | "Architecture diagram"
  | "Application screenshot"
  | "Project report"
  | "Presentation"
  | "VMware screenshot";

/** A real artefact supplied by Usama (image file in /public). */
export interface EvidenceImage {
  type: "image";
  kind: EvidenceKind;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

/** A real document (PDF etc.) in /public/documents. */
export interface EvidenceDocument {
  type: "document";
  kind: EvidenceKind;
  href: string;
  title: string;
  caption?: string;
}

/** A clearly-labelled gap: tells the visitor (and Usama) what evidence is still needed. */
export interface EvidencePlaceholder {
  type: "placeholder";
  kind: EvidenceKind;
  needed: string;
}

export type Evidence = EvidenceImage | EvidenceDocument | EvidencePlaceholder;

/* ───────────────────────────── Project ───────────────────────────── */

export interface CodeSample {
  title: string;
  language: string;
  code: string;
  /** Provenance note shown under the block, e.g. "Historical lab output". */
  note?: string;
}

export type ComponentState = "Configured" | "Tested" | "Explored" | "Planned" | "Not yet integrated";

export interface Project {
  slug: string;
  title: string;
  /** One-line descriptor shown under the title. */
  tagline: string;
  /** Human-readable domain label, e.g. "Network Security". */
  domainLabel: string;
  /** Colour/domain bucket. */
  domain: Domain;
  categories: ProjectCategory[];
  status: ProjectStatus;
  /** Clarification shown next to the status. */
  statusNote?: string;
  depth: Depth[];
  priority: Priority;
  featured?: boolean;
  /** Short summary for cards (≈ 25 words). */
  summary: string;
  overview: string;
  problem?: string;
  objectives?: string[];
  /** Lab or runtime environment. */
  environment?: string[];
  architecture?: {
    description: string;
    diagram?: DiagramKey;
    /** Usama's own diagram image. Shown instead of the conceptual diagram once the file exists in /public. */
    image?: { src: string; alt: string; caption: string; width: number; height: number };
    /** Also render the coded diagram under the image (e.g. a software pipeline next to the network plan). */
    alsoShowDiagram?: boolean;
  };
  /** Per-component state, for projects that mix done and planned parts. */
  components?: { name: string; state: ComponentState }[];
  technologies: string[];
  /** Topics studied (theory / reading) — kept separate from practical work. */
  studied?: string[];
  /** Actual work performed. */
  work: string[];
  /** Explanations the brief asks for (e.g. "What a SIEM does"). */
  explainers?: { title: string; body: string }[];
  codeSamples?: CodeSample[];
  testing?: string[];
  /** Only real, reported outcomes. */
  results?: { items: string[]; caveat?: string };
  troubleshooting?: string[];
  security?: string[];
  limitations?: string[];
  lessons?: string[];
  futureWork?: string[];
  evidence: Evidence[];
  /** Information still missing from Usama (feeds MISSING_INFORMATION.md). */
  missing?: string[];
  github?: string;
  related?: string[];
}

/* ───────────────────────────── Research ───────────────────────────── */

export type ResearchLabel = "Research" | "Proposed" | "In Progress" | "Future Direction";

export interface ResearchItem {
  slug: string;
  title: string;
  label: ResearchLabel;
  summary: string;
  questions: string[];
  approaches?: string[];
  /** Project page with more detail, if any. */
  projectSlug?: string;
}

/* ───────────────────────────── Skills ───────────────────────────── */

export const SKILL_LEVEL_LIST = [
  "Hands-on",
  "Practical Lab",
  "Working Knowledge",
  "Learning",
  "Research / Exploration",
] as const;
export type SkillLevel = (typeof SKILL_LEVEL_LIST)[number];

export interface Skill {
  name: string;
  level: SkillLevel;
  /** Optional slug of a project that demonstrates the skill. */
  evidence?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  domain: Domain;
  skills: Skill[];
}

/* ───────────────────────────── Certifications ───────────────────────────── */

export type CertificationStatus = "Completed" | "In progress" | "Training";
export type CertificationGroup = "Certification" | "Training" | "Course";

export interface Certification {
  name: string;
  shortName: string;
  issuer: string;
  group: CertificationGroup;
  status: CertificationStatus;
  date?: string;
  credentialId?: string;
  verificationUrl?: string;
  image?: { src: string; width: number; height: number };
  notes?: string;
}

/* ───────────────────────────── Visual asset manifest ───────────────────────────── */

export interface VisualAsset {
  id: string;
  /** File path, or source component + key for SVG art rendered in code. */
  path: string;
  project?: string;
  assetType: "Profile photo" | "Hero artwork" | "Domain illustration" | "Project thumbnail" | "Architecture diagram" | "Evidence screenshot" | "Certificate";
  /** The profile photo is a real photograph, not a project visual, so it gets its own honest label. */
  classification: VisualClassification | "REAL PHOTOGRAPH — BACKGROUND REPLACED";
  alt: string;
  caption: string;
}
