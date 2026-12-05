# Missing Information

_Generated from `src/data/projects.ts` on 2026-12-05 by `npm run docs`. Edit the data file, not this document._

Facts the site does not invent. Each gap is shown on the site as a placeholder or simply left out until you supply it.

## Profile and credentials

- [ ] University name (left blank on purpose; add in `src/data/certifications.ts`).
- [ ] Semester: the latest brief says **6th**, your message on 3 Dec says **7th**. The site shows 7th; change `education` in `src/data/certifications.ts` if needed.
- [x] CEH v13 certificate added (certification number from your upload). EC-Council has no public per-certificate URL on the certificate, so no verify link is shown.
- [ ] RHCSA: the uploaded document is a **Corvit Networks training certificate** (20 Dec 2025 – 16 Feb 2026), not the Red Hat exam credential. If you passed the Red Hat exam, send the Red Hat certification ID and it will be added as a separate certification.
- [ ] Check the three Coursera verify codes (E4UGDZU7GJI0, F312SO9WVLGT, 74IPT8W1KAZP). They were read from the images and a letter O could be a zero.
- [ ] Burp Suite scan (6 High / 0 Medium / 41 Low / 66 Info) and the VAPT report (0 / 0 / 3 / 7) have different numbers. They are shown as **two separate assessments**; confirm that is correct, and whether the Burp scan was on an authorised target.
- [ ] CV PDF: put it at `public/documents/usama-rasheed-cv.pdf` and set `cvUrl` in `src/data/profile.ts`.
- [ ] Location (optional).
- [ ] Production domain: set `NEXT_PUBLIC_SITE_URL` when deployed (also used by /.well-known/security.txt).
- [ ] External profile links (LinkedIn, Contra, Upwork, Fiverr, cyberr.ai, GitHub) could not be checked from the build environment; please click each once.

## Visuals

- [x] UMS Hospital GNS3 architecture (your SVG) is used on the hospital network and AI-CyberTwin pages.
- [ ] A live GNS3 screenshot once VLANs and router failover are configured.
- [ ] Real screenshots for the remaining projects (see EVIDENCE_CHECKLIST.md). Topic visuals are original SVG art and are not evidence.

## Per project

### Web Application Security Assessment (VAPT Report)

- [ ] Tools used for this assessment.
- [ ] Whether a sanitised report summary can be shared.

### Web Application Security Labs

- [ ] Which of the studied topics you have practically exploited in labs (so they can be marked as practised).

### Enterprise LAN — STP & EtherChannel

- [ ] Switch models and port numbers used, if you want them shown.

### Enterprise Hospital Network Security Infrastructure

- [ ] A live GNS3 screenshot once the VLANs and failover are configured.

### Linux System Administration (RHCSA)

- [ ] RHCSA credential details if you want a formal badge shown.

### AWS Lambda Troubleshooting with CloudWatch

- [ ] The root cause you found, if you want it documented.

### MPLS Branch Uptime Monitor

- [ ] GitHub repository link, if public.

### AI-CyberTwin — Hospital Cyber-Resilience System

- [ ] Approved FYP title and supervisor-approved scope.

