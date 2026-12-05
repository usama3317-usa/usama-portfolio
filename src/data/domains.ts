import type { Domain, ProjectCategory } from "../lib/types.ts";

/** The six technical domains shown on the home page, with where each one leads. */
export const domains: { id: Domain; title: string; description: string; href: string; category: ProjectCategory }[] = [
  { id: "security", title: "Cybersecurity", description: "Authorised web assessments, Kali Linux labs, vulnerable-machine practice and OWASP testing.", href: "/cybersecurity", category: "Cybersecurity" },
  { id: "soc", title: "SOC & Blue Team", description: "Wazuh endpoint monitoring, file integrity monitoring and log investigation in an isolated lab.", href: "/projects?category=SOC%20%2F%20Blue%20Team", category: "SOC / Blue Team" },
  { id: "network", title: "Network Engineering", description: "VLANs, STP, EtherChannel, routing, IPsec VPNs and ASA firewalls in Packet Tracer and GNS3.", href: "/networking", category: "Networking" },
  { id: "cloud", title: "Cloud Architecture & Cloud Security", description: "AWS architecture with EC2, S3, Lambda and load balancing, secured with IAM least privilege, security groups and CloudWatch logging.", href: "/cloud", category: "Cloud / AWS" },
  { id: "linux", title: "Linux & Virtualization", description: "Linux system administration, VMware multi-VM labs and network emulation with GNS3 and EVE-NG.", href: "/projects?category=Linux%20%2F%20Infrastructure", category: "Linux / Infrastructure" },
  { id: "ai", title: "AI & Security Research", description: "Explainable phishing detection, intrusion-detection research and a hospital cyber digital twin.", href: "/research", category: "AI / Security Research" },
];
