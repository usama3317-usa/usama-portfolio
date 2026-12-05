import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const pages = ["", "/about", "/cybersecurity", "/networking", "/cloud", "/projects", "/skills", "/research", "/certifications", "/contact"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const projectPages = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...pages, ...projectPages];
}
