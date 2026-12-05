import { Container } from "./container";
import { Eyebrow } from "./section";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  art,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  /** Optional illustration shown on the right on large screens. */
  art?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-subtle">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <Container className={art ? "relative grid gap-10 py-14 sm:py-16 lg:grid-cols-[1.4fr_1fr] lg:items-center" : "relative py-14 sm:py-16"}>
        <div>
          <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-[2.6rem] sm:leading-[1.1]">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-lg">{description}</p>}
          {children && <div className="mt-7">{children}</div>}
        </div>
        {art && (
          <div className="hidden overflow-hidden rounded-2xl border border-line shadow-lift lg:block">
            {art}
          </div>
        )}
      </Container>
    </header>
  );
}
