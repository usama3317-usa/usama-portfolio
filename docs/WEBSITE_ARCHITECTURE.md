# Website Architecture

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16.5 (App Router, Turbopack) | Static prerendering, metadata API, image optimisation |
| Rendering | All routes prerendered at build (`cacheComponents` on) | Fast, cheap to host, nothing to attack server-side |
| UI | React 19, TypeScript (strict), Tailwind CSS 4 | Typed content, token-driven styling |
| Icons | lucide-react + inline LinkedIn/GitHub marks | Lucide no longer ships brand icons |
| Fonts | `next/font/google`: Inter for body and headings | Self-hosted at build, no runtime font requests |
| Motion | CSS transitions only | Framer Motion not needed; smaller bundle; respects `prefers-reduced-motion` |

## Routes

| Route | Source | Notes |
|---|---|---|
| `/` | `src/app/page.tsx` | Hero + photo, 6 domains, 8 featured projects, about, skills, certifications, research, contact CTA |
| `/about` | `src/app/about/page.tsx` | Journeys: security, networking, SOC, Linux, cloud, software/AI |
| `/cybersecurity`, `/networking`, `/cloud` | `src/components/domain/domain-page.tsx` | Shared template: focus, sorted project list, related skills |
| `/projects` | `src/app/projects/page.tsx` + `project-explorer.tsx` | Client filtering; `?category=` in the URL; search; status filter |
| `/projects/[slug]` | `src/app/projects/[slug]/page.tsx` | 35 static pages, sections render only when data exists |
| `/skills`, `/research`, `/certifications`, `/contact` | `src/app/*/page.tsx` | Data-driven |
| `sitemap.xml`, `robots.txt`, `opengraph-image`, `icon.svg` | `src/app/` | SEO |

## Content model (`src/lib/types.ts`)

- **Project**: slug, title, tagline, domain + label, categories (9), status (7), depth (8 labels), priority, summary, overview, problem, objectives, environment, architecture (drawn diagram and/or own image), components with state, technologies, studied, work, explainers, code samples, testing, results (+ caveat), troubleshooting, security, limitations, lessons, future work, evidence, missing, GitHub, related.
- **ResearchItem**, **SkillCategory/Skill**, **Certification**, **VisualAsset**.

## Project detail sections (in order, each shown only if filled)

Title · domain · status (+note) · categories · depth · topic visual → Overview → Problem → Objectives → Environment → Architecture diagram → Technologies → Actual work (+ studied topics kept separate) → Configuration & implementation depth (components state, explainers) → Configuration & commands → Testing & verification → Results (+ caveat) → Troubleshooting → Security → Limitations → Lessons → Future improvements → Evidence gallery → Related projects. The sidebar shows the GitHub link only when a real repository exists, and lists sections still to document.

## Visual system

- `src/components/art/art-canvas.tsx`: one renderer, 12 compositions (topology, tunnel, radar, shield, pipeline, stack, wave, graph, cloud, segments, firewall, replicate). A seeded generator uses the slug so every project looks different.
- `src/data/art-specs.ts`: which composition and icons each project/domain uses, plus alt text.
- `src/components/diagrams/`: data-driven topology renderer and 14 diagram specs.
- `src/components/ui/lightbox.tsx`: native `<dialog>` zoom for diagrams and evidence images.

## Security headers (`next.config.ts`)

`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, restrictive `Permissions-Policy`, `poweredByHeader: false`.
