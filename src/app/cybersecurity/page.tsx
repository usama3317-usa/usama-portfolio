import type { Metadata } from "next";
import { DomainPage } from "@/components/domain/domain-page";

export const metadata: Metadata = {
  title: "Cybersecurity",
  description: "Cybersecurity and SOC work by Usama Rasheed: authorised web application assessment, Kali Linux and vulnerable-machine labs, OWASP testing and Wazuh endpoint monitoring.",
  alternates: { canonical: "/cybersecurity" },
};

export default function CybersecurityPage() {
  return (
    <DomainPage
      c={{
        eyebrow: "Cybersecurity & SOC",
        title: "Offensive fundamentals and defensive monitoring, practised safely",
        description:
          "Authorised web assessments, isolated attack labs and endpoint monitoring. Every offensive technique here was practised only on my own lab or on platforms and targets where I had permission.",
        domain: "security",
        categories: ["Cybersecurity", "SOC / Blue Team"],
        skillIds: ["cybersecurity", "soc", "tools"],
        focus: [
          { title: "Assessment & reporting", body: "Authorised vulnerability assessment and web scanning of live websites, written up as a VAPT report with severity ratings and remediation advice." },
          { title: "Isolated attack labs", body: "Kali Linux against Metasploitable and DVWA-style targets on a host-only network: discovery, controlled scanning, enumeration and validation." },
          { title: "Detection & monitoring", body: "A Wazuh manager and agent lab for file integrity monitoring and Windows events, plus Splunk exploration for log analysis." },
        ],
        note: "Home-lab monitoring is presented as a learning environment, not an enterprise SOC. Client targets, findings detail and unredacted reports are never published.",
      }}
    />
  );
}
