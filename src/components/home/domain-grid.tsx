import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { domains } from "@/data/domains";
import { projects } from "@/data/projects";
import { DomainArt } from "@/components/art/project-art";
import { cn, domainStyles } from "@/lib/utils";

export function DomainGrid() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {domains.map((d) => {
        const n = projects.filter((p) => p.categories.includes(d.category)).length;
        const s = domainStyles[d.id];
        return (
          <li key={d.id}>
            <Link
              href={d.href}
              className="group surface-card flex h-full flex-col overflow-hidden rounded-xl transition duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-lift"
            >
              <div className="aspect-[16/7] overflow-hidden border-b border-line">
                <DomainArt domain={d.id} decorative className="h-full w-full transition duration-500 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-ink">{d.title}</h3>
                  <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", s.soft)}>{n} items</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{d.description}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand transition-all group-hover:gap-1.5">
                  Explore <ArrowRight aria-hidden className="size-4" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
