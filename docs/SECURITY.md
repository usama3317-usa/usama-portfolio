# Website Security — v5

The site is fully static (every page prerendered), has no login, no database, no API that stores data and no third-party scripts. That removes most of the attack surface. The remaining controls are set in `next.config.ts`.

## HTTP security headers (all routes)

| Header | Value | Why |
|---|---|---|
| Content-Security-Policy | `default-src 'self'`, `script-src 'self' 'unsafe-inline'`, `style-src 'self' 'unsafe-inline'`, `img-src 'self' data: blob:`, `font-src 'self'`, `connect-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `frame-src 'none'`, `upgrade-insecure-requests` | Only this origin can load scripts, styles, images, fonts or connections. No plugins, no framing, no form posts elsewhere. |
| Strict-Transport-Security | `max-age=63072000; includeSubDomains; preload` | Forces HTTPS for two years once deployed on HTTPS. |
| X-Frame-Options | `DENY` | Clickjacking protection for older browsers (CSP `frame-ancestors` covers modern ones). |
| X-Content-Type-Options | `nosniff` | Stops MIME sniffing. |
| Referrer-Policy | `strict-origin-when-cross-origin` | Sends only the origin to other sites. |
| Permissions-Policy | camera, microphone, geolocation, payment, USB, serial, sensors and more all disabled | The site needs none of them. |
| Cross-Origin-Opener-Policy | `same-origin` | Isolates the browsing context from other windows. |
| Cross-Origin-Resource-Policy | `same-origin` | Other sites cannot embed this site's files. |
| X-DNS-Prefetch-Control, X-Permitted-Cross-Domain-Policies, Origin-Agent-Cluster | `off`, `none`, `?1` | Small hardening extras. |

`X-Powered-By` is removed (`poweredByHeader: false`) and production browser source maps are off.

### Why `'unsafe-inline'` for scripts

Next.js puts its page data in inline `<script>` tags. A nonce-based CSP needs every page to render on each request, which would remove static generation (see `node_modules/next/dist/docs/app/guides/content-security-policy.md`, "Static vs Dynamic Rendering with CSP"). Because the site has no user input, no third-party scripts and no stored data, the risk is low. If stricter CSP is required later, switch to nonces in `proxy.ts` and accept dynamic rendering.

## Content safety

- IP and MAC addresses in screenshots are pixelated before publishing (nmap, Wireshark).
- URLs in the PhishX sandbox screenshots are pixelated (one is a live phishing URL).
- The Burp Suite scan target is withheld; only the summary counts are shown.
- The confidential VAPT report is summarised only (counts), never published.
- No email address from certificate file names is used anywhere.
- Your phone number appears only on the Contact page.
- The architecture SVG was checked before publishing: no scripts, no `foreignObject`, no external links, no IP addresses. It is served as a static file and rendered with `<img>`, which cannot run scripts.
- SVGs never go through the image optimizer (`dangerouslyAllowSVG: false`).

## security.txt

`/.well-known/security.txt` (RFC 9116) points to the Contact page. It uses `NEXT_PUBLIC_SITE_URL`, so set that variable when you deploy.

## What is not deployed

No vulnerable apps, scanners, proxies, VPN services, malware samples or attack tools are hosted. The site only shows evidence of lab work.

## After deployment, check

- https://securityheaders.com and https://observatory.mozilla.org for your domain.
- That the site redirects HTTP to HTTPS (Vercel does this by default).
