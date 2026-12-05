/**
 * Generates the portfolio inventory documents from src/data/projects.ts (the single source of truth).
 * Run with: npm run docs   (Node 22.18+ strips TypeScript types natively)
 */
import { writeFileSync } from "node:fs";
import { projects } from "../src/data/projects.ts";
import { research } from "../src/data/research.ts";
import { visualAssets } from "../src/data/visual-assets.ts";

const today = new Date().toISOString().slice(0, 10);
const esc = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const join = (a, sep = "; ") => (a && a.length ? a.map(esc).join(sep) : "—");
const header = (title, intro) => `# ${title}\n\n_Generated from \`src/data/projects.ts\` on ${today} by \`npm run docs\`. Edit the data file, not this document._\n\n${intro}\n\n`;

const evidenceSummary = (p) => {
  const real = p.evidence.filter((e) => e.type !== "placeholder");
  const needed = p.evidence.filter((e) => e.type === "placeholder");
  const parts = [];
  if (real.length) parts.push(`Available: ${real.map((e) => e.kind).join(", ")}`);
  if (needed.length) parts.push(`Required: ${needed.map((e) => e.kind).join(", ")}`);
  return parts.join(" · ") || "—";
};

/* ── PORTFOLIO_INVENTORY.md ── */
{
  let md = header(
    "Portfolio Inventory",
    `Every project, lab, academic activity and technical experiment on the site (${projects.length} entries). Research directions are listed separately at the end.`,
  );
  md += "| # | Project Name | Technical Domain | Current Status | Tools and Technologies | Actual Work Performed | Configuration / Implementation Depth | Testing and Verification | Evidence Available or Required | Portfolio Priority |\n";
  md += "|---|---|---|---|---|---|---|---|---|---|\n";
  projects.forEach((p, i) => {
    md += `| ${i + 1} | ${esc(p.title)} | ${esc(p.domainLabel)} | ${esc(p.status)} | ${join(p.technologies, ", ")} | ${join(p.work)} | ${join(p.depth, ", ")} | ${join(p.testing)} | ${esc(evidenceSummary(p))} | ${esc(p.priority)}${p.featured ? " (featured)" : ""} |\n`;
  });
  md += `\n## Research and future development (${research.length})\n\n| Title | Label | Related project |\n|---|---|---|\n`;
  research.forEach((r) => (md += `| ${esc(r.title)} | ${r.label} | ${r.projectSlug ?? "—"} |\n`));
  writeFileSync("PORTFOLIO_INVENTORY.md", md);
}

/* ── PROJECT_STATUS_MATRIX.md ── */
{
  const statuses = [...new Set(projects.map((p) => p.status))];
  const cats = [...new Set(projects.flatMap((p) => p.categories))];
  let md = header("Project Status Matrix", "Status, depth and priority of every project, and how they are distributed across categories.");
  md += "## Count by status\n\n| Status | Count |\n|---|---|\n";
  statuses.forEach((s) => (md += `| ${s} | ${projects.filter((p) => p.status === s).length} |\n`));
  md += "\n## Category × status\n\n| Category | " + statuses.join(" | ") + " | Total |\n|---|" + statuses.map(() => "---").join("|") + "|---|\n";
  cats.forEach((c) => {
    const inCat = projects.filter((p) => p.categories.includes(c));
    md += `| ${c} | ${statuses.map((s) => inCat.filter((p) => p.status === s).length || "").join(" | ")} | ${inCat.length} |\n`;
  });
  md += "\n## All projects\n\n| Project | Status | Status note | Depth | Priority | Categories | Page |\n|---|---|---|---|---|---|---|\n";
  projects.forEach((p) => {
    md += `| ${esc(p.title)} | ${p.status} | ${esc(p.statusNote ?? "")} | ${p.depth.join(", ")} | ${p.priority} | ${p.categories.join(", ")} | /projects/${p.slug} |\n`;
  });
  writeFileSync("PROJECT_STATUS_MATRIX.md", md);
}

/* ── EVIDENCE_CHECKLIST.md ── */
{
  let md = header(
    "Evidence Checklist",
    "Tick items off as you add real screenshots or documents. Put files in `public/images/projects/<slug>/` (or `public/documents/`), then replace the matching placeholder in `src/data/projects.ts` with an `image` or `document` entry. Redact IPs, account IDs, keys and client details first.",
  );
  projects.forEach((p) => {
    md += `## ${p.title}\n\n_Status: ${p.status} · page: /projects/${p.slug}_\n\n`;
    p.evidence.forEach((e) => {
      if (e.type === "placeholder") md += `- [ ] **${e.kind}**: ${e.needed}\n`;
      else md += `- [x] **${e.kind}**: ${e.type === "image" ? e.src : e.href}\n`;
    });
    if (p.architecture?.image) md += `- [ ] **Own diagram file**: \`public${p.architecture.image.src}\` (shown automatically once the file exists)\n`;
    md += "\n";
  });
  md += "## Visual asset manifest\n\n| Asset | Type | Classification | Path |\n|---|---|---|---|\n";
  visualAssets.forEach((a) => (md += `| ${a.id} | ${a.assetType} | ${a.classification} | \`${a.path}\` |\n`));
  writeFileSync("EVIDENCE_CHECKLIST.md", md);
}

/* ── MISSING_INFORMATION.md (project part) ── */
{
  let md = header(
    "Missing Information",
    "Facts the site does not invent. Each gap is shown on the site as a placeholder or simply left out until you supply it.",
  );
  md += `## Profile and credentials\n\n- [ ] University name (left blank on purpose; add in \`src/data/certifications.ts\`).\n- [ ] Semester: the latest brief says **6th**, your message on 3 Dec says **7th**. The site shows 7th; change \`education\` in \`src/data/certifications.ts\` if needed.\n- [x] CEH v13 certificate added (certification number from your upload). EC-Council has no public per-certificate URL on the certificate, so no verify link is shown.
- [ ] RHCSA: the uploaded document is a **Corvit Networks training certificate** (20 Dec 2025 – 16 Feb 2026), not the Red Hat exam credential. If you passed the Red Hat exam, send the Red Hat certification ID and it will be added as a separate certification.
- [ ] Check the three Coursera verify codes (E4UGDZU7GJI0, F312SO9WVLGT, 74IPT8W1KAZP). They were read from the images and a letter O could be a zero.
- [ ] Burp Suite scan (6 High / 0 Medium / 41 Low / 66 Info) and the VAPT report (0 / 0 / 3 / 7) have different numbers. They are shown as **two separate assessments**; confirm that is correct, and whether the Burp scan was on an authorised target.
- [ ] CV PDF: put it at \`public/documents/usama-rasheed-cv.pdf\` and set \`cvUrl\` in \`src/data/profile.ts\`.
- [ ] Location (optional).
- [ ] Production domain: set \`NEXT_PUBLIC_SITE_URL\` when deployed (also used by /.well-known/security.txt).
- [ ] External profile links (LinkedIn, Contra, Upwork, Fiverr, cyberr.ai, GitHub) could not be checked from the build environment; please click each once.

## Visuals

- [x] UMS Hospital GNS3 architecture (your SVG) is used on the hospital network and AI-CyberTwin pages.
- [ ] A live GNS3 screenshot once VLANs and router failover are configured.
- [ ] Real screenshots for the remaining projects (see EVIDENCE_CHECKLIST.md). Topic visuals are original SVG art and are not evidence.

## Per project\n\n`;
  projects.forEach((p) => {
    if (p.missing?.length) {
      md += `### ${p.title}\n\n` + p.missing.map((m) => `- [ ] ${m}`).join("\n") + "\n\n";
    }
  });
  writeFileSync("MISSING_INFORMATION.md", md);
}

console.log(`Docs generated for ${projects.length} projects, ${research.length} research items, ${visualAssets.length} visual assets.`);
