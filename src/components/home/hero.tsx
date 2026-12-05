import Image from "next/image";
import { ArrowRight, GraduationCap, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { education } from "@/data/certifications";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";

const headline = profile.headline.split(" | ");

const degree = education[0];

export function Hero() {
  const documented = projects.filter((p) => p.status !== "Planned").length;
  const facts = [
    { value: "2 yrs", label: "hands-on lab work" },
    { value: String(documented), label: "documented projects & labs" },
    { value: "AWS", label: "cloud architecture & security labs" },
  ];
  const photo = (
    <Image
      src="/images/profile/usama-rasheed-cutout.webp"
      alt="Portrait of Usama Rasheed"
      width={700}
      height={1045}
      priority
      sizes="(min-width: 1024px) 440px, 300px"
      className="relative h-auto w-full drop-shadow-[0_20px_30px_rgba(2,20,30,0.45)]"
    />
  );
  return (
    <section className="relative border-b border-line bg-canvas">
      <Container className="py-6 sm:py-10">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-lift">
          {/* Desktop: full-width cyber banner background, darker on the right behind the photo */}
          <Image
            src="/images/profile/cyber-banner-bg.svg"
            alt=""
            aria-hidden
            fill
            unoptimized
            priority
            className="hidden object-cover object-right lg:block"
          />

          {/* Mobile: banner strip with the photo on top */}
          <div className="relative h-[360px] overflow-hidden sm:h-[440px] lg:hidden">
            <Image src="/images/profile/cyber-banner-bg.svg" alt="" aria-hidden fill unoptimized className="object-cover object-[82%_50%]" />
            <Image
              src="/images/profile/usama-rasheed-cutout.webp"
              alt="Portrait of Usama Rasheed"
              width={700}
              height={1045}
              priority
              sizes="260px"
              className="absolute bottom-0 left-[58%] h-[92%] w-auto max-w-none -translate-x-1/2 drop-shadow-[0_20px_30px_rgba(2,20,30,0.45)]"
            />
          </div>

          <div className="relative grid lg:min-h-[640px] lg:grid-cols-[1.1fr_0.9fr]">
            <div className="px-6 pb-10 pt-8 sm:px-10 lg:py-16 lg:pl-14 lg:pr-4 lg:self-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-3 py-1 text-xs font-medium text-ink-2 shadow-card">
                <span aria-hidden className="size-1.5 rounded-full bg-brand" />
                Open to internships, junior roles and freelance work
              </p>
              <h1 className="mt-6 text-[2.5rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-[3.5rem]">{profile.name}</h1>
              <p className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] font-medium text-brand-strong sm:text-base">
                {headline.map((h, i) => (
                  <span key={h} className="inline-flex items-center gap-2.5">
                    {i > 0 && <span aria-hidden className="h-4 w-px bg-line-strong" />}
                    <span>{h}</span>
                  </span>
                ))}
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink-2">
                <GraduationCap aria-hidden className="size-4 text-accent" />
                {degree.degree} · {degree.status.replace(/^In progress — /, "")}
              </p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-2">{profile.intro}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/projects">
                  View My Projects <ArrowRight aria-hidden className="size-4" />
                </ButtonLink>
                <ButtonLink href="/skills" variant="secondary">
                  Explore My Skills
                </ButtonLink>
                <ButtonLink href="/contact" variant="ghost">
                  <Mail aria-hidden className="size-4" /> Contact Me
                </ButtonLink>
              </div>

              <dl className="mt-10 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line shadow-card">
                {facts.map((f) => (
                  <div key={f.label} className="bg-white/95 px-4 py-3">
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <span className="block font-[family-name:var(--font-display)] text-lg font-semibold text-ink">{f.value}</span>
                      <span className="block text-[11.5px] leading-snug text-ink-3">{f.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                {profile.links.linkedin && (
                  <li>
                    <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-ink-3 hover:text-ink">
                      <LinkedInIcon className="size-4" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                )}
                {profile.links.github && (
                  <li>
                    <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-ink-3 hover:text-ink">
                      <GitHubIcon className="size-4" /> GitHub<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div className="relative hidden items-end justify-center lg:flex">
              <div className="w-[420px] xl:w-[440px]">{photo}</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
