import { Hero } from "@/components/home/hero";
import { DomainGrid } from "@/components/home/domain-grid";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { AboutPreview, ResearchSnapshot, SkillsSnapshot } from "@/components/home/home-sections";
import { ContactCta } from "@/components/home/contact-cta";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section>
        <SectionHeading
          eyebrow="Technical domains"
          title="Six areas, one connected practice"
          description="Security, networks and cloud overlap in real infrastructure, so I work across all of them, with clear labels for what is built, tested or still being explored."
        />
        <DomainGrid />
      </Section>
      <Section tone="surface">
        <SectionHeading
          eyebrow="Featured work"
          title="Projects with the strongest evidence"
          description="Each card shows its real status. Open any project for the architecture, configuration, testing, troubleshooting and evidence."
          action={
            <ButtonLink href="/projects" variant="secondary">
              All projects & labs <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
          }
        />
        <FeaturedProjects />
      </Section>
      <Section>
        <SectionHeading eyebrow="About" title="Software engineering student, security practitioner in the lab" />
        <AboutPreview />
      </Section>
      <Section tone="surface">
        <SectionHeading
          eyebrow="Technical skills"
          title="Skills, labelled by how I have actually used them"
          description="No percentages. Each skill is tagged Hands-on, Practical Lab, Working Knowledge, Learning or Research / Exploration."
          action={
            <ButtonLink href="/skills" variant="secondary">
              Full skills <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
          }
        />
        <SkillsSnapshot />
      </Section>
      <Section>
        <SectionHeading
          eyebrow="Research direction"
          title="Where my work is heading"
          description="Proposals and research directions, kept separate from completed work."
          action={
            <ButtonLink href="/research" variant="secondary">
              Research <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
          }
        />
        <ResearchSnapshot />
      </Section>
      <ContactCta />
    </>
  );
}
