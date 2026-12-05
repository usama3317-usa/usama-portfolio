import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Container } from "@/components/ui/container";
import { navItems } from "@/components/navigation/nav-items";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <p className="text-sm font-semibold text-accent">HTTP 404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">This route doesn&apos;t resolve</h1>
      <p className="mt-4 max-w-md text-ink-2">
        The page you asked for doesn&apos;t exist or has moved. Try one of these instead.
      </p>
      <ul className="mt-8 flex flex-wrap justify-center gap-2">
        {navItems.map((n) => (
          <li key={n.href}>
            <Link href={n.href} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-subtle">
              {n.href === "/" ? <ArrowLeft aria-hidden className="size-4" /> : <Compass aria-hidden className="size-4 text-ink-3" />}
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
