import Image from "next/image";
import { CircleDashed, FileText } from "lucide-react";
import type { Evidence } from "@/lib/types";
import { site } from "@/data/profile";
import { ClassificationTag } from "@/components/ui/badges";
import { Lightbox } from "@/components/ui/lightbox";

/**
 * Real evidence (screenshots, documents) and clearly-labelled gaps.
 * To add evidence: put the file in /public/images/projects/<slug>/ and add an "image" entry in projects.ts.
 */
export function EvidenceGallery({ items }: { items: Evidence[] }) {
  const visible = items.filter((e) => e.type !== "placeholder" || site.showEvidencePlaceholders);
  if (visible.length === 0) {
    return <p className="text-sm text-ink-3">No evidence published for this project yet.</p>;
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {visible.map((e, i) => (
        <li key={i}>
          {e.type === "image" && (
            <figure className="relative overflow-hidden rounded-xl border border-line bg-surface">
              <Lightbox label={e.caption} wide={false}>
                <Image src={e.src} alt={e.alt} width={e.width} height={e.height} className="mx-auto h-auto max-w-full" sizes="96vw" />
              </Lightbox>
              <Image src={e.src} alt={e.alt} width={e.width} height={e.height} className="h-auto w-full bg-subtle" sizes="(min-width: 768px) 50vw, 100vw" />
              <figcaption className="border-t border-line px-4 py-3">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-accent">{e.kind}</span>
                  <ClassificationTag value="ACTUAL PROJECT EVIDENCE" />
                </span>
                <span className="mt-1.5 block text-sm text-ink-2">{e.caption}</span>
              </figcaption>
            </figure>
          )}
          {e.type === "document" && (
            <a
              href={e.href}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card flex h-full items-start gap-3 rounded-xl p-4 hover:border-line-strong"
            >
              <FileText aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
              <span>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-accent">{e.kind}</span>
                <span className="mt-1 block font-semibold text-ink">{e.title}</span>
                {e.caption && <span className="mt-1 block text-sm text-ink-2">{e.caption}</span>}
              </span>
            </a>
          )}
          {e.type === "placeholder" && (
            <div className="flex h-full flex-col rounded-xl border border-dashed border-line-strong bg-subtle/60 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <CircleDashed aria-hidden className="size-4 text-amber-600" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-3">{e.kind}</span>
                <ClassificationTag value="PLACEHOLDER — EVIDENCE REQUIRED" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{e.needed}</p>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
