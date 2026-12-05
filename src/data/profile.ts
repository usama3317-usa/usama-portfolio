/**
 * Personal profile and links.
 * Edit this file to update name, positioning, links, CV and contact details.
 * Any value set to `null` is hidden automatically on the site.
 */

export const profile = {
  name: "Usama Rasheed",
  initials: "UR",
  role: "Cybersecurity | Network Security | Networking | Cloud Architecture | Cloud Security",
  positioning: ["Cybersecurity", "Network Security", "Networking", "Cloud Architecture", "Cloud Security"],
  location: null as string | null, // e.g. "Lahore, Pakistan" — add if you want it shown
  headline: "Cybersecurity | Network Security | Networking | Cloud Architecture | Cloud Security",
  intro:
    "I explore and build practical cybersecurity, networking, cloud architecture and cloud security projects — combining security laboratories, network engineering, AWS, Linux administration and software development.",
  shortBio:
    "I'm in the 7th semester of a BS in Software Engineering and have spent the last two years working in my own security and network lab, kept on current tool versions: building segmented networks in Packet Tracer and GNS3, monitoring endpoints with Wazuh, testing vulnerable applications from Kali Linux, and deploying services on AWS. Beyond the lab, I have carried out authorised vulnerability assessments and web scanning on a few live websites. I'm currently practising cloud and cloud security on AWS: identity, network access control and logging.",
  availability: "Open to internships, junior security / network / cloud roles and freelance work.",

  email: "usamarasheed7711@gmail.com",
  /** Shown on the Contact page only. */
  phone: { display: "+92 305 7132317", href: "tel:+923057132317" },

  /** Put the PDF at public/documents/usama-rasheed-cv.pdf, then set this to "/documents/usama-rasheed-cv.pdf". */
  cvUrl: null as string | null,

  links: {
    github: "https://github.com/usama3317-usa" as string | null,
    linkedin: "https://www.linkedin.com/in/chusama317",
    cyberr: "https://cyberr.ai/s/QELK96O",
    contra: "https://contra.com/usama_rasheed_3pa102im",
    upwork: "https://www.upwork.com/freelancers/~011e922324c606b0e3",
    fiverr: "https://www.fiverr.com/s/aezpjDK",
  },
} as const;

export type ProfileLinks = typeof profile.links;

export const site = {
  /** Production URL. Set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom domain. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  title: "Usama Rasheed — Cybersecurity, Networking & Cloud Security",
  description:
    "Portfolio of Usama Rasheed: hands-on cybersecurity labs, network engineering, SOC monitoring, AWS cloud infrastructure and cloud security work, with documented status and evidence for every project.",
  /**
   * When true, projects show dashed "evidence pending" cards describing what is still needed.
   * Set to false to hide those cards once you are happy with the evidence you have uploaded.
   */
  showEvidencePlaceholders: true,
};
