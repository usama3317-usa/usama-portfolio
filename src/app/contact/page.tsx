import type { Metadata } from "next";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { getSocialLinks } from "@/components/layout/social-links";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${profile.name} by email, phone or professional profiles for internships, junior security, network and cloud roles or freelance work.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const links = getSocialLinks("size-5");
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch" description={profile.availability} />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="surface-card rounded-2xl p-7">
            <span className="inline-flex size-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Mail aria-hidden className="size-5" />
            </span>
            <h2 className="mt-5 text-lg font-semibold text-ink">Email</h2>
            <p className="mt-1 text-sm text-ink-2">The best way to reach me. I usually reply within a couple of days.</p>
            <a href={`mailto:${profile.email}`} className="mt-4 block break-all text-[15px] font-medium text-ink hover:text-brand">
              {profile.email}
            </a>
            <ButtonLink href={`mailto:${profile.email}`} className="mt-5">
              <Mail aria-hidden className="size-4" /> Send an email
            </ButtonLink>
          </div>
          <div className="surface-card rounded-2xl p-7">
            <span className="inline-flex size-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Phone aria-hidden className="size-5" />
            </span>
            <h2 className="mt-5 text-lg font-semibold text-ink">Phone</h2>
            <p className="mt-1 text-sm text-ink-2">For recruiters and confirmed opportunities.</p>
            <a href={profile.phone.href} className="mt-4 block text-[15px] font-medium text-ink hover:text-accent">
              {profile.phone.display}
            </a>
            <ButtonLink href={profile.phone.href} variant="secondary" className="mt-5">
              <Phone aria-hidden className="size-4" /> Call
            </ButtonLink>
          </div>
        </div>

        <h2 className="mt-14 text-xl font-semibold text-ink">Professional profiles</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 surface-card rounded-xl p-5 transition hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-subtle text-ink">{l.icon}</span>
                <span className="flex-1">
                  <span className="block font-semibold text-ink">{l.label}</span>
                  <span className="block text-sm text-ink-3">{l.description}</span>
                </span>
                <ArrowUpRight aria-hidden className="size-4 text-ink-3 transition group-hover:text-ink" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-2xl text-sm text-ink-3">
          This site has no contact form and collects no data. Email and the links above go directly to me.
        </p>
      </Section>
    </>
  );
}
