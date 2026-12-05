import type { DiagramKey } from "@/lib/types";
import { ClassificationTag } from "@/components/ui/badges";
import { Lightbox } from "@/components/ui/lightbox";
import { diagrams } from "./registry";
import { Topology } from "./topology";

export function Diagram({ name, caption }: { name: DiagramKey; caption?: string }) {
  const spec = diagrams[name];
  return (
    <figure className="relative overflow-hidden rounded-xl border border-line bg-white">
      <Lightbox label={spec.title}>
        <Topology spec={spec} id={`dgz-${name}`} />
      </Lightbox>
      <div className="bg-grid overflow-x-auto p-3 pt-12 sm:p-5 sm:pt-12">
        <div className="min-w-[620px]">
          <Topology spec={spec} id={`dg-${name}`} />
        </div>
      </div>
      <figcaption className="flex flex-col gap-2 border-t border-line bg-subtle px-4 py-3 text-xs leading-relaxed text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <span>{caption ?? spec.title}. Drawn from project notes; illustrates the design, not a screenshot of the lab.</span>
        <ClassificationTag value="TECHNICAL ARCHITECTURE DIAGRAM" className="self-start sm:self-auto" />
      </figcaption>
    </figure>
  );
}
