import Link from "next/link";
import { profile } from "@/data/profile";

export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden className={className}>
      <rect width="36" height="36" rx="9" fill="#0f172a" />
      <path d="M18 6.5 27 10v7.2c0 5.6-3.8 10-9 12.3-5.2-2.3-9-6.7-9-12.3V10l9-3.5Z" fill="none" stroke="#34d399" strokeWidth="1.5" />
      <text x="18" y="21.4" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#e6edf3" fontFamily="var(--font-display), system-ui, sans-serif" letterSpacing="0.3">
        {profile.initials}
      </text>
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${profile.name} — home`}>
      <LogoMark />
      <span className="flex flex-col leading-tight">
        <span className="text-[15px] font-semibold tracking-tight text-ink">{profile.name}</span>
        <span className="hidden text-[10.5px] uppercase tracking-[0.14em] text-ink-3 sm:block">Security · Network · Cloud</span>
      </span>
    </Link>
  );
}
