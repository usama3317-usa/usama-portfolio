import { cn } from "@/lib/utils";
import { Container } from "./container";

export function Section({
  id,
  className,
  children,
  tone = "canvas",
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  tone?: "canvas" | "surface";
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", tone === "surface" && "border-y border-line bg-subtle", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-brand", className)}>
      <span aria-hidden className="h-px w-6 bg-brand/60" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
        <Tag className="text-2xl font-semibold tracking-tight text-ink sm:text-[2rem] sm:leading-tight">{title}</Tag>
        {description && <p className="mt-3 text-base leading-relaxed text-ink-2">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
