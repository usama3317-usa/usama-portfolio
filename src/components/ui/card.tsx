import { cn } from "@/lib/utils";

export function Card({ className, children, interactive }: { className?: string; children: React.ReactNode; interactive?: boolean }) {
  return (
    <div
      className={cn(
        "surface-card rounded-xl",
        interactive && "transition duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift",
        className,
      )}
    >
      {children}
    </div>
  );
}
