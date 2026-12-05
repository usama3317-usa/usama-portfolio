# Usama Rasheed — Portfolio (v5)

Personal portfolio for **Usama Rasheed**: Cybersecurity | Network Security | Networking | Cloud Infrastructure.

A fully static Next.js site with no database, no backend and no tracking. All content lives in typed data files in `src/data/`, so you can add or edit a project, skill, research item or certification without touching any component.

| | |
|---|---|
| **Pages** | Home · About · Cybersecurity · Networking · Cloud & Infrastructure · Projects & Labs (search + 9 category filters + status filter) · 36 project pages · Skills · Research · Certifications & Education · Contact · 404 |
| **Design** | Simple light theme: white cards on #F6F8FA, slate text, emerald primary, teal-blue secondary, Inter throughout. See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) |
| **Visuals** | Real profile photo (home banner cut-out; studio backdrop on About) · your UMS Hospital architecture SVG · 8 real evidence images (IPs, MACs and URLs redacted) · 6 certificate images · 6 domain illustrations · 36 topic thumbnails · 14 coded architecture diagrams. Every visual is labelled with its classification. **No AI image generator was used.** |
| **Security** | Strict CSP and security headers on every route, no third-party scripts, RFC 9116 security.txt. See [docs/SECURITY.md](docs/SECURITY.md) |
| **Honesty** | 7 project statuses, 8 depth labels, 5 skill labels, 4 research labels, evidence placeholders, result caveats, certificates shown only on the Certifications page |

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Requires Node.js 20.9+ (Node 22.18+ for `npm run docs`).

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build (every page prerendered) / serve it |
| `npm run lint` · `npm run typecheck` | ESLint · route types + `tsc --noEmit` |
| `npm run check` | Lint, type check and build. Run before every push |
| `npm run docs` | Regenerates PORTFOLIO_INVENTORY.md, PROJECT_STATUS_MATRIX.md, EVIDENCE_CHECKLIST.md and MISSING_INFORMATION.md from the data |

## Where things live

| To change… | Edit |
|---|---|
| Name, intro, links, phone, CV | `src/data/profile.ts` |
| Projects (all sections, status, evidence) | `src/data/projects.ts` |
| Skills and labels | `src/data/skills.ts` |
| Research items | `src/data/research.ts` |
| Certifications and education (semester) | `src/data/certifications.ts` |
| Topic visuals per project | `src/data/art-specs.ts` |
| Architecture diagrams | `src/components/diagrams/registry.tsx` |
| Visual manifest | `src/data/visual-assets.ts` |
| Colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |

## Adding real evidence

1. Redact IPs, account IDs, keys, hostnames and client details.
2. Save the screenshot to `public/images/projects/<slug>/<name>.png` (or a PDF to `public/documents/`).
3. In `src/data/projects.ts`, replace the matching `ph(...)` placeholder with an `image` (or `document`) entry, including width, height, alt and caption.
4. Run `npm run docs` and `npm run check`.

The GNS3 hospital diagram is already wired: save it as `public/images/projects/hospital-network-security/gns3-department-topology.png` and it replaces the drawn diagram automatically.

## Documentation

- [PORTFOLIO_INVENTORY.md](PORTFOLIO_INVENTORY.md) · [PROJECT_STATUS_MATRIX.md](PROJECT_STATUS_MATRIX.md) · [EVIDENCE_CHECKLIST.md](EVIDENCE_CHECKLIST.md) · [MISSING_INFORMATION.md](MISSING_INFORMATION.md)
- [docs/WEBSITE_ARCHITECTURE.md](docs/WEBSITE_ARCHITECTURE.md) · [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) · [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) · [docs/TESTING_REPORT.md](docs/TESTING_REPORT.md) · [docs/VISUAL_ASSET_PROMPTS.md](docs/VISUAL_ASSET_PROMPTS.md)

## Content and safety rules

- Never publish passwords, keys, tokens, private keys, sensitive private IPs, client targets or unredacted reports.
- Never deploy vulnerable apps, scanners, proxies, VPN services or malware alongside this site. It is a static portfolio only.
- Nothing is invented: no employer, credential ID, metric, URL or deployment status that you have not supplied.
- Legacy lab crypto (DES, MD5, DH group 2) is labelled educational; modern recommendation is IKEv2, AES-256, SHA-256/384, DH group 14+.
