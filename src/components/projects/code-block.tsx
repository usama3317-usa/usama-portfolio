export function CodeBlock({ title, code, note, language }: { title: string; code: string; note?: string; language: string }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-[#070b10]">
      <figcaption className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="font-mono text-xs text-ink-2">{title}</span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-3">{language}</span>
      </figcaption>
      <pre className="overflow-x-auto p-4 text-[12.5px] leading-relaxed text-[#d5dee6]">
        <code className="font-mono">{code}</code>
      </pre>
      {note && <p className="border-t border-line px-4 py-2 text-xs text-ink-3">{note}</p>}
    </figure>
  );
}
