# Deployment Guide

The site is **not deployed yet**. Nothing has been pushed to GitHub or published. These are the steps when you are ready.

## 1. Before you deploy

```bash
npm ci
npm run check      # lint + typecheck + build must all pass
npm run docs       # refresh inventory docs
```

Check that no secrets are in the repository: `.env*` files are git-ignored (except `.env.example`).

## 2. Push to GitHub

```bash
git init            # if needed
git add .
git commit -m "Portfolio v3"
git branch -M main
git remote add origin https://github.com/usama3317-usa/<repo-name>.git
git push -u origin main
```

## 3. Deploy on Vercel (recommended)

1. Sign in at vercel.com with GitHub, choose **Add New → Project**, import the repository.
2. Framework preset: **Next.js** (auto-detected). Build command `next build`, no output override.
3. Environment variable (optional until you have a domain): `NEXT_PUBLIC_SITE_URL=https://your-domain` (no trailing slash). Without it the site uses Vercel's production URL for canonical links and the sitemap.
4. Deploy. Every push to `main` redeploys.

## 4. Custom domain

Vercel → Project → Settings → Domains → add your domain, then create the DNS records Vercel shows you at your registrar. Set `NEXT_PUBLIC_SITE_URL` to the new domain and redeploy.

## 5. After deploying

- Open `/sitemap.xml`, `/robots.txt` and `/opengraph-image` to confirm they load.
- Click every external profile link once (they could not be verified from the build environment).
- Share the link on LinkedIn to check the preview card.

## Other hosts

Any Node 20.9+ host can run `npm run build && npm start`. Netlify and Cloudflare also support Next.js through their adapters.

## Never deploy alongside this site

Vulnerable test applications, scanners, proxies, VPN services, malware samples or any unrestricted security tool.
