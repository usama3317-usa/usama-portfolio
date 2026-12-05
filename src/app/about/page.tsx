import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Cloud, Compass, Eye, GraduationCap, Network, ServerCog, ShieldCheck, Target } from "lucide-react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { education } from "@/data/certifications";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}: background, cybersecurity and networking journey, cloud security interests, education and career goals.`,
  alternates: { canonical: "/about" },
};

const journeys = [
  {
    icon: ShieldCheck,
    title: "Cybersecurity journey",
    body: "I started with ethical hacking fundamentals, working through reconnaissance, enumeration and vulnerability validation against deliberately vulnerable machines on an isolated VMware network. Web application security followed: OWASP Top 10 classes such as SQL injection, XSS, IDOR and JWT issues, tested with Burp Suite on Juice Shop, DVWA, bWAPP and PortSwigger's Web Security Academy. CEH v13 gave that practice a structured methodology, and I have since applied it in authorised vulnerability assessments and web scanning of a few live websites. On the defensive side I built a Wazuh lab to see how endpoint events become alerts.",
    link: { href: "/projects?category=Cybersecurity", label: "Security projects" },
  },
  {
    icon: Network,
    title: "Networking journey",
    body: "Networking is the foundation the rest of my work stands on. In Cisco Packet Tracer and GNS3 I have built VLAN-segmented LANs, trunks and inter-VLAN routing, tuned Spanning Tree root priority, bundled links with EtherChannel and configured site-to-site IPsec VPNs. I'm currently preparing for CCNA. My final year project builds on this: a department-segmented hospital network designed in GNS3.",
    link: { href: "/projects?category=Networking", label: "Networking projects" },
  },
  {
    icon: Eye,
    title: "SOC & SIEM",
    body: "To understand detection from the defender's side I built a Wazuh lab: a manager on Ubuntu and an agent on a Windows endpoint, all on an isolated VMware network. I used it to watch file integrity monitoring and Windows events turn into alerts, and explored Splunk searches for log analysis. It is a home lab, not an enterprise SOC, but it taught me how telemetry, rules and triage fit together.",
    link: { href: "/projects?category=SOC%20%2F%20Blue%20Team", label: "SOC projects" },
  },
  {
    icon: ServerCog,
    title: "Linux, virtualization & troubleshooting",
    body: "Almost everything I build runs on Linux or inside VMware. RHCSA-style administration (users, permissions, services, storage, SSH) is daily work, and I separate lab traffic with NAT and host-only networks. A lot of real learning came from troubleshooting: GNS3 image compatibility, ASAv acceleration issues, a failing Lambda and unhealthy load-balancer targets.",
    link: { href: "/projects?category=Linux%20%2F%20Infrastructure", label: "Linux & infrastructure projects" },
  },
  {
    icon: Cloud,
    title: "Cloud infrastructure & cloud security",
    body: "On AWS I have deployed EC2 web servers, configured security groups, set up target groups and health checks behind a load balancer, replicated S3 data across regions and traced a failing Lambda function through CloudWatch logs. I am currently practising cloud security: identity and least privilege in IAM, network access control with security groups, and using logs to investigate what happened.",
    link: { href: "/cloud", label: "Cloud & infrastructure" },
  },
  {
    icon: BrainCircuit,
    title: "Software development & AI-assisted security research",
    body: "My software engineering degree means I also build tools: a real-time uptime monitor in Node.js and Socket.IO, a packet visualiser in Python with Scapy and PyQtGraph, and PhishX, a phishing URL classifier with a Flask API. My final year project, AI-CyberTwin, combines all of this into a hospital cyber digital twin that uses synthetic data only.",
    link: { href: "/research", label: "Research" },
  },
];

const values = [
  { title: "Accuracy over impression", text: "I label work for what it is: lab, prototype, research or planned. Results are reported with their caveats." },
  { title: "Authorised testing only", text: "Offensive techniques are practised only on my own isolated lab or on platforms that permit it." },
  { title: "Document as I build", text: "Configurations, troubleshooting steps and lessons are written down so the work can be checked and repeated." },
  { title: "Security by design", text: "Segmentation, least privilege and logging are part of the design, not added at the end." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Software engineering student with two years of hands-on security, network and cloud lab work"
        description={profile.intro}
        art={
          <div className="relative aspect-[4/5] max-h-[420px] w-full">
            <Image src="/images/profile/usama-rasheed.webp" alt="Portrait of Usama Rasheed" fill sizes="380px" className="object-cover object-[50%_20%]" />
          </div>
        }
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold text-ink">Technical background</h2>
              <div className="prose-tech mt-4 max-w-3xl text-base leading-relaxed text-ink-2">
                <p>{profile.shortBio}</p>
                <p>
                  My software engineering studies give me a developer&apos;s view of the systems I try to secure. I am
                  not an expert in every tool listed on this site; each project states honestly whether I configured,
                  tested, studied or only explored it. What I enjoy most is the mix of building, breaking and
                  troubleshooting, and I keep improving one lab at a time.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {journeys.map((j) => (
                <article key={j.title} className="surface-card rounded-xl p-6">
                  <h2 className="flex items-center gap-3 text-lg font-semibold text-ink">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <j.icon aria-hidden className="size-4.5" />
                    </span>
                    {j.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-ink-2">{j.body}</p>
                  <Link href={j.link.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                    {j.link.label} <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </article>
              ))}
            </div>

            <div>
              <h2 className="flex items-center gap-2 text-xl font-semibold text-ink">
                <Compass aria-hidden className="size-5 text-accent" /> Technical interests
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {[
                  "Security monitoring and detection engineering",
                  "Network segmentation and secure architecture",
                  "Cloud security on AWS",
                  "Explainable AI for intrusion and phishing detection",
                  "Healthcare network security and digital twins",
                  "Securing AI agents and verifying vulnerabilities automatically",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-2 rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink">
                    <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="flex items-center gap-2 text-xl font-semibold text-ink">
                <Target aria-hidden className="size-5 text-accent" /> Career objectives
              </h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-ink-2">
                In the near term I&apos;m looking for an internship or junior role in a SOC, network security or cloud
                infrastructure team, where I can apply what I&apos;ve practised in labs to real environments under
                experienced engineers. Longer term I want to work on securing hybrid network and cloud infrastructure,
                combining detection, architecture and automation.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-ink">Professional values</h2>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {values.map((v) => (
                  <div key={v.title} className="rounded-xl border border-line bg-surface p-5">
                    <dt className="font-semibold text-ink">{v.title}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink-2">{v.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {education.map((e) => (
              <div key={e.degree} className="surface-card rounded-xl p-5">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                  <GraduationCap aria-hidden className="size-4" /> Education
                </p>
                <p className="mt-3 font-semibold text-ink">{e.degree}</p>
                {e.institution && <p className="text-sm text-ink-2">{e.institution}</p>}
                <p className="mt-1 text-sm text-ink-3">{e.status}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-ink-2">
                  {e.focus.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-ink-3" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="surface-card rounded-xl p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Availability</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">{profile.availability}</p>
              <ButtonLink href="/contact" className="mt-4 w-full">
                Get in touch
              </ButtonLink>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
