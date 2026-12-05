import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { navItems } from "@/components/navigation/nav-items";
import { LogoMark } from "@/components/ui/logo";
import { PROJECT_CATEGORIES } from "@/lib/types";
import { getSocialLinks } from "./social-links";

/** Cached so the footer stays static; the year refreshes whenever the site is rebuilt or revalidated. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const links = getSocialLinks();
  const year = await currentYear();
  return (
    <footer className="border-t border-line bg-subtle">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1fr_0.9fr]">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark />
            <span className="font-[family-name:var(--font-display)] text-base font-semibold text-ink">{profile.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-3">
            Cybersecurity, network security, networking and cloud infrastructure: documented labs, honest status labels and real evidence.
          </p>
          <a href={`mailto:${profile.email}`} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand hover:text-brand-strong">
            <Mail aria-hidden className="size-4" />
            {profile.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-3">Site</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-ink-2 lg:grid-cols-1">
            {navItems.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Project categories">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-3">Project categories</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-ink-2 lg:grid-cols-1">
            {PROJECT_CATEGORIES.map((c) => (
              <li key={c}>
                <Link href={`/projects?category=${encodeURIComponent(c)}`} className="hover:text-ink">
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-3">Profiles</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-ink-2 lg:grid-cols-1">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ink">
                  {l.icon}
                  {l.label}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-5 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {profile.name}. All lab work performed in isolated or authorised environments.
          </p>
          <a href="#top" className="inline-flex items-center gap-1.5 font-medium text-ink-2 hover:text-ink">
            <ArrowUp aria-hidden className="size-3.5" /> Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
