import type { VisualAsset } from "../lib/types.ts";
import { domainArt, projectArt } from "./art-specs.ts";
import { projects } from "./projects.ts";
import { certifications } from "./certifications.ts";

/**
 * Central manifest of every visual on the site.
 * Honesty rule: no image on this site was produced by an AI image generator.
 * Topic visuals are original SVG compositions drawn in code (CONCEPTUAL VISUAL);
 * architecture diagrams are drawn from project notes (TECHNICAL ARCHITECTURE DIAGRAM);
 * real screenshots go in /public/images/projects/<slug>/ and become ACTUAL PROJECT EVIDENCE.
 */

const titleOf = (slug: string) => projects.find((p) => p.slug === slug)?.title ?? slug;

const profileAssets: VisualAsset[] = [
  {
    id: "profile-photo",
    path: "public/images/profile/usama-rasheed.webp",
    assetType: "Profile photo",
    classification: "REAL PHOTOGRAPH — BACKGROUND REPLACED",
    alt: "Portrait of Usama Rasheed",
    caption: "Supplied photograph (grey suit). The garden background was replaced with an original code-drawn cybersecurity background (cyber-banner-bg.svg); face and proportions are unedited. Used on the About page.",
  },
  {
    id: "profile-cutout",
    path: "public/images/profile/usama-rasheed-cutout.webp",
    assetType: "Profile photo",
    classification: "REAL PHOTOGRAPH — BACKGROUND REPLACED",
    alt: "Portrait of Usama Rasheed",
    caption: "Same supplied photograph with the background removed (transparent), placed over the cybersecurity banner on the home page. Face and proportions are unedited.",
  },
  {
    id: "home-banner-background",
    path: "public/images/profile/cyber-banner-bg.svg",
    assetType: "Hero artwork",
    classification: "CONCEPTUAL VISUAL",
    alt: "Decorative background: circuit traces, network nodes and a shield outline on a light-to-teal gradient",
    caption: "Original SVG drawn in code for the home banner. Decorative only; not a screenshot and not AI-generated.",
  },
];

const domainAssets: VisualAsset[] = Object.entries(domainArt).map(([key, spec]) => ({
  id: `domain-${key}`,
  path: `src/data/art-specs.ts#domainArt.${key}`,
  assetType: "Domain illustration",
  classification: "CONCEPTUAL VISUAL",
  alt: spec.alt,
  caption: "Original SVG illustration drawn in code. Not a screenshot.",
}));

const thumbnailAssets: VisualAsset[] = Object.entries(projectArt).map(([slug, spec]) => ({
  id: `thumb-${slug}`,
  path: `src/data/art-specs.ts#projectArt.${slug}`,
  project: slug,
  assetType: "Project thumbnail",
  classification: "CONCEPTUAL VISUAL",
  alt: spec.alt,
  caption: `Topic illustration for ${titleOf(slug)}. Not evidence of the work itself.`,
}));

const diagramAssets: VisualAsset[] = projects
  .filter((p) => p.architecture?.diagram)
  .map((p) => ({
    id: `diagram-${p.architecture!.diagram}`,
    path: `src/components/diagrams/registry.tsx#${p.architecture!.diagram}`,
    project: p.slug,
    assetType: "Architecture diagram" as const,
    classification: "TECHNICAL ARCHITECTURE DIAGRAM" as const,
    alt: p.architecture!.description,
    caption: "Drawn from project notes; illustrates the design, not a screenshot of the lab.",
  }));

const userImageAssets: VisualAsset[] = projects
  .filter((p) => p.architecture?.image)
  .map((p) => ({
    id: `user-diagram-${p.slug}`,
    path: `public${p.architecture!.image!.src}`,
    project: p.slug,
    assetType: "Architecture diagram" as const,
    classification: "TECHNICAL ARCHITECTURE DIAGRAM" as const,
    alt: p.architecture!.image!.alt,
    caption: "Usama's own architecture diagram (supplied SVG, drawn from the build plan). Shown instead of the coded diagram.",
  }));

const evidenceAssets: VisualAsset[] = projects.flatMap((p) =>
  p.evidence.flatMap((e, i) =>
    e.type === "image"
      ? [
          {
            id: `evidence-${p.slug}-${i + 1}`,
            path: `public${e.src}`,
            project: p.slug,
            assetType: "Evidence screenshot" as const,
            classification: "ACTUAL PROJECT EVIDENCE" as const,
            alt: e.alt,
            caption: `${e.caption} Supplied by Usama; sensitive details redacted before publishing.`,
          },
        ]
      : [],
  ),
);

const certificateAssets: VisualAsset[] = certifications
  .filter((c) => c.image)
  .map((c) => ({
    id: `certificate-${c.shortName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    path: `public${c.image!.src}`,
    assetType: "Certificate" as const,
    classification: "ACTUAL PROJECT EVIDENCE" as const,
    alt: `${c.name} certificate issued by ${c.issuer}`,
    caption: "Supplied certificate image. Shown only on the Certifications page.",
  }));

export const visualAssets: VisualAsset[] = [
  ...profileAssets,
  ...domainAssets,
  ...thumbnailAssets,
  ...diagramAssets,
  ...userImageAssets,
  ...evidenceAssets,
  ...certificateAssets,
];
