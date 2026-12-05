import { Briefcase, Globe, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";

export type SocialLink = { label: string; href: string; icon: React.ReactNode; description: string };

/** Builds the list of profile links, skipping any that are not set in profile.ts. */
export function getSocialLinks(iconClass = "size-4"): SocialLink[] {
  const l = profile.links;
  const all: (SocialLink | null)[] = [
    l.linkedin ? { label: "LinkedIn", href: l.linkedin, icon: <LinkedInIcon className={iconClass} />, description: "Professional profile" } : null,
    l.github ? { label: "GitHub", href: l.github, icon: <GitHubIcon className={iconClass} />, description: "Code and lab repositories" } : null,
    l.cyberr ? { label: "cyberr.ai", href: l.cyberr, icon: <Globe aria-hidden className={iconClass} />, description: "Cybersecurity profile" } : null,
    l.upwork ? { label: "Upwork", href: l.upwork, icon: <Briefcase aria-hidden className={iconClass} />, description: "Freelance profile" } : null,
    l.fiverr ? { label: "Fiverr", href: l.fiverr, icon: <Briefcase aria-hidden className={iconClass} />, description: "Freelance services" } : null,
    l.contra ? { label: "Contra", href: l.contra, icon: <Briefcase aria-hidden className={iconClass} />, description: "Freelance profile" } : null,
  ];
  return all.filter((x): x is SocialLink => x !== null);
}

export function EmailLink({ className }: { className?: string }) {
  return (
    <a href={`mailto:${profile.email}`} className={className}>
      <Mail aria-hidden className="size-4" />
      {profile.email}
    </a>
  );
}
