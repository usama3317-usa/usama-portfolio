"use client";

import { useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";

/**
 * Wraps a figure (diagram or image) with an "Expand" control that opens it in a native modal dialog.
 * Esc and a click on the backdrop close it; focus returns to the trigger.
 */
export function Lightbox({ label, children, wide = true }: { label: string; children: React.ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function show() {
    setOpen(true);
    ref.current?.showModal();
  }
  function close() {
    ref.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-white/90 px-2.5 shadow-card py-1.5 text-xs font-medium text-ink-2 backdrop-blur transition-colors hover:text-ink"
      >
        <Maximize2 aria-hidden className="size-3.5" /> Expand<span className="sr-only">: {label}</span>
      </button>
      <dialog
        ref={ref}
        aria-label={label}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === ref.current && close()}
        className="m-auto max-h-[92dvh] w-[min(96vw,1400px)] max-w-none rounded-2xl border border-line-strong bg-subtle p-0 text-ink backdrop:bg-slate-900/50 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
          <p className="text-sm font-medium text-ink">{label}</p>
          <button type="button" onClick={close} className="inline-flex size-9 items-center justify-center rounded-lg border border-line text-ink-2 hover:text-ink" aria-label="Close">
            <X aria-hidden className="size-4" />
          </button>
        </div>
        <div className="overflow-auto p-4 sm:p-6">{open && <div className={wide ? "min-w-[760px]" : undefined}>{children}</div>}</div>
      </dialog>
    </>
  );
}
