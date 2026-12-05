import type { Certification } from "../lib/types.ts";

/**
 * Certifications, training and courses. Shown ONLY on /certifications (never on the home page).
 * Dates, IDs and verify links were read from the certificate images Usama uploaded.
 * Never put an email address here (one certificate's original filename contained one).
 */
export const certifications: Certification[] = [
  {
    name: "Certified Ethical Hacker (CEH v13)",
    shortName: "CEH v13",
    issuer: "EC-Council",
    group: "Certification",
    status: "Completed",
    date: "Issued 20 December 2025 · renewal due 1 January 2027",
    credentialId: "ECC9301264758",
    image: { src: "/images/certificates/ceh-v13.webp", width: 1400, height: 1107 },
    notes: "Ethical hacking methodology: reconnaissance, scanning, enumeration, system and web application attacks, and reporting. Practical work from the course is on the CEH v13 Practical Labs project page.",
  },
  {
    name: "Cisco Certified Network Associate (CCNA)",
    shortName: "CCNA",
    issuer: "Cisco",
    group: "Certification",
    status: "In progress",
    notes: "Currently preparing. Switching, routing, VLANs, STP, EtherChannel and IPsec labs on this site are part of that preparation.",
  },
  {
    name: "Red Hat Certified System Administrator (RHCSA) — training course",
    shortName: "RHCSA training",
    issuer: "Corvit Networks",
    group: "Training",
    status: "Training",
    date: "20 December 2025 – 16 February 2026",
    image: { src: "/images/certificates/corvit-rhcsa-training.webp", width: 1400, height: 992 },
    notes: "Certificate of Merit for completing Corvit's instructor-led RHCSA course: users and groups, permissions, storage, services, networking and SELinux basics. This is a training certificate, not the Red Hat exam credential.",
  },
  {
    name: "CyberSavvy: Navigating Linux & Essential Cybersecurity",
    shortName: "CyberSavvy",
    issuer: "Urdu Courses",
    group: "Course",
    status: "Completed",
    date: "26 July 2024 · 7 hours",
    credentialId: "99a6cbde0a5b523a",
    image: { src: "/images/certificates/urducourses-cybersavvy.webp", width: 1280, height: 990 },
    notes: "Eight modules: cybersecurity basics, online protection, virtualization, Linux security, OSINT and scanning, exploitation and password cracking.",
  },
  {
    name: "Introduction to Cybersecurity",
    shortName: "Intro to Cybersecurity",
    issuer: "Cisco Networking Academy",
    group: "Course",
    status: "Completed",
    date: "17 March 2025",
    image: { src: "/images/certificates/cisco-intro-to-cybersecurity.webp", width: 1400, height: 949 },
  },
  {
    name: "Foundations of Cybersecurity",
    shortName: "Foundations of Cybersecurity",
    issuer: "Google · Coursera",
    group: "Course",
    status: "Completed",
    date: "21 June 2026",
    verificationUrl: "https://coursera.org/verify/E4UGDZU7GJI0",
    image: { src: "/images/certificates/google-foundations-of-cybersecurity.webp", width: 1400, height: 1082 },
  },
  {
    name: "Play It Safe: Manage Security Risks",
    shortName: "Play It Safe",
    issuer: "Google · Coursera",
    group: "Course",
    status: "Completed",
    date: "21 June 2026",
    verificationUrl: "https://coursera.org/verify/F312SO9WVLGT",
    image: { src: "/images/certificates/google-play-it-safe.webp", width: 1400, height: 1082 },
  },
  {
    name: "Connect and Protect: Networks and Network Security",
    shortName: "Connect and Protect",
    issuer: "Google · Coursera",
    group: "Course",
    status: "Completed",
    date: "21 June 2026",
    verificationUrl: "https://coursera.org/verify/74IPT8W1KAZP",
    image: { src: "/images/certificates/google-connect-and-protect.webp", width: 1400, height: 1082 },
  },
];

export const education = [
  {
    degree: "BS Software Engineering",
    institution: null as string | null, // add your university name when you want it shown
    // The latest brief said 6th semester; Usama confirmed 7th semester on 3 Dec. Change here if needed.
    status: "In progress — 7th semester",
    focus: [
      "Software engineering fundamentals",
      "Parallel computing with C++ and OpenMP",
      "Cloud computing (academic architecture project)",
      "Final year project: AI-CyberTwin — Hospital Cyber-Resilience System (in progress)",
    ],
  },
];
