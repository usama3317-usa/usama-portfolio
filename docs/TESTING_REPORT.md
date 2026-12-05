# Testing Report — Portfolio v5 (photo banner, certifications, FYP architecture, security headers)

## v5 changes tested

- Home banner with the new transparent photo; no certificate content on the home page.
- Certifications page: 7 entries in Certifications, Training and Courses, with certificate images and Coursera verify links.
- Hospital network and AI-CyberTwin pages: OPNsense edge, your architecture SVG (with lightbox) and explanations.
- New CEH v13 Practical Labs page; evidence on Metasploitable, Network Discovery, VMware lab and PhishX.
- Security headers and CSP on every route: no CSP violations or console errors on 11 key pages.
- The animated DNS-spoofing image keeps all 70 frames through the image optimizer.
- /.well-known/security.txt returns RFC 9116 content.

---

Previous report (v4) follows; the same checks were re-run for v5.

# Testing Report — Portfolio v4 (light theme)

Run on 5 December 2026 against a local production build (`next build` + `next start`), Node 22, headless Chrome via Playwright.

## Automated checks

| Check | Result |
|---|---|
| `npm run lint` (ESLint, Next core-web-vitals + TypeScript) | Pass, 0 problems |
| `npm run typecheck` (route types + `tsc --noEmit`, strict) | Pass |
| `npm run build` | Pass, 52 static outputs (13 pages + 35 project pages + sitemap, robots, OG image, icon) |
| `npm run docs` | Generated inventory, status matrix, evidence checklist and missing-info docs (35 projects, 6 research items, 59 visual assets) |

## Functional tests (Playwright)

| Test | Result |
|---|---|
| Internal link crawl from `/` | 54 URLs, 0 broken |
| Project search "wazuh" | 3 of 35 |
| Search with no match | Empty state shown, reset restores 35 |
| Category filter "Cloud / AWS" | 11 of 35, URL updates to `?category=Cloud+%2F+AWS` |
| Status filter "Planned" on top | 1 result |
| Deep link `/projects?category=Networking` | 9 of 35 |
| Mobile menu (390px): open, Esc closes, closes on navigation | Pass |
| Diagram lightbox: opens as modal, Esc closes | Pass |
| Every page: exactly one `<h1>`, no image without `alt`, no duplicate ids | Pass |
| Browser console errors/warnings on 12 pages at 1366px and 4 at 390px | None |

## Visual review

v4 switched the whole site to a simple light theme and re-tested: lint, typecheck and build pass, the functional tests above all pass again, and home, about, projects, research and a project page were re-screenshotted at 1366px and 390px with no console errors. Earlier fixes still in place: card art switched to fit-inside so icons are never cropped, research labels no longer stretch, the AI-CyberTwin diagram now spans the full card width, and classification tags no longer wrap.

## Security and privacy

| Check | Result |
|---|---|
| Secret scan of `src`, `public`, `scripts`, docs (AWS keys, private keys, password/secret/api-key assignments) | No matches |
| `.env*` git-ignored, only `.env.example` committed | Yes |
| Phone number appears only on `/contact` | Yes |
| Security headers configured | nosniff, Referrer-Policy, X-Frame-Options DENY, Permissions-Policy |
| No vulnerable apps, scanners, proxies or tools shipped | Static portfolio only |

## Not verified

- External links (LinkedIn, GitHub, cyberr.ai, Contra, Upwork, Fiverr) — the build environment's proxy blocks outbound requests to these sites. Click each once after deploying.
- Real-device testing (Safari/iOS, Firefox). Only Chromium was used.
- Lighthouse scores were not recorded.

## Deployment readiness

| Item | Status |
|---|---|
| Builds cleanly, all pages static | Ready |
| SEO: titles, descriptions, canonical URLs, sitemap, robots, OG image | Ready (set `NEXT_PUBLIC_SITE_URL` once a domain exists) |
| Content honesty: statuses, caveats, placeholders | Ready |
| Real evidence screenshots | Pending (see EVIDENCE_CHECKLIST.md) |
| GNS3 hospital diagram file | Pending (drop-in path documented) |
| Credential verification links | Pending |
| Deployed | **No.** Nothing has been pushed or deployed. |
