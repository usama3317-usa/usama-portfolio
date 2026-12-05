# Design System

Simple, light and realistic. White cards on a soft grey-blue canvas, slate text, emerald for primary actions and completed work, teal-blue for network/cloud accents. No neon, no fake terminals or dashboards.

## Colour tokens (`src/app/globals.css`)

| Token | Value | Use |
|---|---|---|
| `canvas` | `#F6F8FA` | Page background |
| `subtle` | `#EEF2F6` | Alternate sections, page headers, footer |
| `surface` / `elevated` | `#FFFFFF` | Cards, buttons |
| `line` / `line-strong` | `#E2E8F0` / `#CBD5E1` | Borders |
| `ink` / `ink-2` / `ink-3` | `#0F172A` / `#334155` / `#5B6B80` | Text (all AA on white and canvas) |
| `brand` | `#047857` (emerald 700) | Primary buttons, links, active nav |
| `accent` | `#0E7490` (cyan 700) | Secondary highlights, focus ring |

Domain colours: security `#047857`, SOC `#0F766E`, network `#0E7490`, cloud `#1D4ED8`, Linux `#475569`, AI `#6D28D9`, software `#B45309`.

## Status language

| Status | Treatment |
|---|---|
| Completed Project | Solid emerald badge |
| Hands-on Lab | Emerald |
| Academic Project | Sky |
| Prototype / Report | Cyan |
| In Progress | Amber |
| Research / Exploration | Violet; card visual is shorter and desaturated |
| Planned | Slate; card visual is shorter and desaturated |

Skill labels: Hands-on (emerald), Practical Lab (teal), Working Knowledge (cyan), Learning (amber), Research / Exploration (violet). No percentages.

Visual classifications appear as small monospace tags: `TECHNICAL ARCHITECTURE DIAGRAM` (cyan), `ACTUAL PROJECT EVIDENCE` (emerald), `PLACEHOLDER — EVIDENCE REQUIRED` (amber), `CONCEPTUAL VISUAL` (grey). Code blocks stay dark for readability.

## Typography

- Body: Inter, 16–18px, line-height ~1.65.
- Headings: Inter 600–700, tight tracking (one standard font across the site). H1 40–60px on the home hero, ~40px on page headers.
- Eyebrows: 12px uppercase, 0.16em tracking, emerald with a short rule.
- Monospace only in code blocks and classification tags.

## Layout

- Content width `max-w-6xl` (1152px); header `max-w-7xl`.
- Section rhythm: 64px mobile / 96px desktop.
- Grids: 1 → 2 → 3 columns for cards; featured projects use a wide lead card.
- Desktop nav from 1280px (`xl`); below that a full-width menu.

## Components

`surface-card` (card with hairline highlight) · `ButtonLink` (primary / secondary / ghost) · `StatusBadge` · `ResearchBadge` · `TechTag` · `ClassificationTag` · `Lightbox` · `PageHeader` (optional illustration) · `Section` / `SectionHeading` · `ProjectCard` · `ProjectArt` / `DomainArt` · `Diagram`.

## Motion

Hover lift (−4px) and border brighten on cards, 1.03 zoom on card visuals, 350ms page fade. All disabled under `prefers-reduced-motion`.

## Portrait

4:5 rounded rectangle, 8px inner padding, `object-position: 50% 20%` to keep the face clear, soft emerald/cyan blur behind the frame, name chip overlaid at the bottom. Photo identity untouched; only the background was replaced with a light neutral studio backdrop and a soft shadow.
