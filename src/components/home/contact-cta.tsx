import { ArrowRight, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function ContactCta() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden surface-card rounded-2xl p-8 sm:p-12">
          <div aria-hidden className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Let&apos;s talk about security, networks or cloud.</h2>
              <p className="mt-3 text-ink-2">{profile.availability}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={`mailto:${profile.email}`}>
                <Mail aria-hidden className="size-4" /> Email me
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                All contact options <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
