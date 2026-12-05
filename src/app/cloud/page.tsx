import type { Metadata } from "next";
import { DomainPage } from "@/components/domain/domain-page";

export const metadata: Metadata = {
  title: "Cloud Architecture & Cloud Security",
  description: "AWS cloud architecture and cloud security work by Usama Rasheed: EC2, S3 replication and lifecycle, IAM, Lambda and CloudWatch troubleshooting, load balancing, monitoring and Linux administration.",
  alternates: { canonical: "/cloud" },
};

export default function CloudPage() {
  return (
    <DomainPage
      c={{
        eyebrow: "Cloud architecture & cloud security",
        title: "Cloud architecture on AWS, secured by design",
        description:
          "Compute, storage, load balancing and monitoring on AWS, secured with IAM least privilege, security groups and CloudWatch logging, alongside the Linux and virtualization skills that every cloud workload depends on.",
        domain: "cloud",
        categories: ["Cloud / AWS", "Linux / Infrastructure"],
        skillIds: ["cloud", "linux"],
        focus: [
          { title: "Compute & web hosting", body: "EC2 instances running Apache and NGINX, security groups scoped to the ports actually needed, and SSH by key pair." },
          { title: "Storage & resilience", body: "S3 versioning, cross-region replication with an IAM role, and lifecycle rules that move or expire objects over time." },
          { title: "Operations & security", body: "CloudWatch logs to diagnose a failing Lambda, target-group health checks, a monitoring stack experiment and IAM least-privilege practice." },
        ],
        note: "No AWS access keys, account IDs or private infrastructure details are published. AWS is named only to describe the services used; this site has no affiliation with or endorsement from AWS.",
      }}
    />
  );
}
