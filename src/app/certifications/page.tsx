import type { Metadata } from "next";
import Image from "next/image";
import { Award, BadgeCheck, BookOpen, GraduationCap, Info, Presentation } from "lucide-react";
import { certifications, education } from "@/data/certifications";
import type { Certification, CertificationGroup } from "@/lib/types";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { Lightbox } from "@/components/ui/lightbox";
import { certStatusStyles, cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Certifications & Education",
  description:
    "Certifications, training and completed courses of Usama Rasheed: CEH v13, CCNA in progress, RHCSA training, Cisco and Google cybersecurity courses, and education.",
  alternates: { canonical: "/certifications" },
};

const groups: { id: CertificationGroup; title: string; intro: string; icon: typeof Award }[] = [
  { id: "Certification", title: "Certifications", intro: "Professional certifications, completed or in preparation.", icon: Award },
  { id: "Training", title: "Training", intro: "Instructor-led training programmes.", icon: Presentation },
  { id: "Course", title: "Courses", intro: "Completed online courses with their certificates.", icon: BookOpen },
];

function CertCard({ c, compact }: { c: Certification; compact?: boolean }) {
  return (
    <article className="flex h-full flex-col overflow-hidden surface-card rounded-xl">
      {c.image && (
        <figure className="relative border-b border-line bg-subtle">
          <Lightbox label={`${c.name} certificate`}>
            <Image src={c.image.src} alt={`${c.name} certificate issued by ${c.issuer}`} width={c.image.width} height={c.image.height} className="mx-auto h-auto max-w-full" sizes="96vw" />
          </Lightbox>
          <Image
            src={c.image.src}
            alt={`${c.name} certificate issued by ${c.issuer}`}
            width={c.image.width}
            height={c.image.height}
            className="h-auto w-full"
            sizes={"(min-width: 768px) 580px, 100vw"}
          />
        </figure>
      )}
      <div className={cn("flex flex-1 flex-col", compact ? "p-5" : "p-6")}>
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset", certStatusStyles[c.status])}>{c.status}</span>
        </div>
        <h3 className={cn("mt-3 font-semibold text-ink", compact ? "text-base" : "text-lg")}>{c.name}</h3>
        <dl className="mt-3 grid grid-cols-[6.5rem_1fr] gap-y-1.5 text-sm">
          <dt className="text-ink-3">Issuer</dt>
          <dd className="text-ink">{c.issuer}</dd>
          {c.date && (
            <>
              <dt className="text-ink-3">Date</dt>
              <dd className="text-ink">{c.date}</dd>
            </>
          )}
          {c.credentialId && (
            <>
              <dt className="text-ink-3">{c.group === "Course" ? "Certificate ID" : "Certification no."}</dt>
              <dd className="font-mono text-ink">{c.credentialId}</dd>
            </>
          )}
          {c.verificationUrl && (
            <>
              <dt className="text-ink-3">Verification</dt>
              <dd>
                <a href={c.verificationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
                  <BadgeCheck aria-hidden className="size-4" /> Verify on Coursera<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </>
          )}
        </dl>
        {c.notes && <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink-2">{c.notes}</p>}
      </div>
    </article>
  );
}

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Certifications & education"
        title="Credentials, training and courses"
        description="Every certificate I hold, in one place. Select a certificate image to view it full size."
      />
      <Section>
        <div className="mb-10 flex items-start gap-3 surface-card rounded-xl p-4 text-sm text-ink-2">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
          <p>
            Coursera certificates link to their public verification pages. The CEH v13 certificate can be checked with EC-Council using the
            certification number shown. Training certificates confirm course completion, not an exam credential.
          </p>
        </div>

        <div className="space-y-14">
          {groups.map((g) => {
            const items = certifications.filter((c) => c.group === g.id);
            if (!items.length) return null;
            const compact = g.id === "Course";
            return (
              <section key={g.id} aria-labelledby={`group-${g.id}`}>
                <h2 id={`group-${g.id}`} className="flex items-center gap-2 text-xl font-semibold text-ink">
                  <g.icon aria-hidden className="size-5 text-brand" /> {g.title}
                </h2>
                <p className="mt-1 text-sm text-ink-3">{g.intro}</p>
                <ul className={cn("mt-6 grid gap-5", "md:grid-cols-2")}>
                  {items.map((c) => (
                    <li key={c.name}>
                      <CertCard c={c} compact={compact} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </Section>

      <Section tone="surface">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-ink">
          <GraduationCap aria-hidden className="size-5 text-accent" /> Education
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {education.map((e) => (
            <article key={e.degree} className="surface-card rounded-xl p-6">
              <h3 className="text-lg font-semibold text-ink">{e.degree}</h3>
              {e.institution && <p className="text-ink-2">{e.institution}</p>}
              <p className="mt-1 text-sm text-ink-3">{e.status}</p>
              <h4 className="mt-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">Related academic and project work</h4>
              <ul className="mt-2 space-y-1.5 text-sm text-ink-2">
                {e.focus.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
