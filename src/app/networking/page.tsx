import type { Metadata } from "next";
import { DomainPage } from "@/components/domain/domain-page";

export const metadata: Metadata = {
  title: "Networking",
  description: "Network engineering labs by Usama Rasheed: VLANs, STP, EtherChannel, routing, site-to-site IPsec VPN, Cisco ASA and a GNS3 hospital network design.",
  alternates: { canonical: "/networking" },
};

export default function NetworkingPage() {
  return (
    <DomainPage
      c={{
        eyebrow: "Network engineering",
        title: "Switched, routed and secured networks, built and verified in emulators",
        description:
          "Cisco switching and routing labs in Packet Tracer and GNS3, site-to-site VPNs and firewalls, and an in-progress hospital network that segments every department.",
        domain: "network",
        categories: ["Networking"],
        skillIds: ["networking", "linux"],
        focus: [
          { title: "Switching & resilience", body: "VLANs, 802.1Q trunks, inter-VLAN routing, STP root placement and EtherChannel bundles, verified with show commands." },
          { title: "Secure connectivity", body: "Site-to-site IPsec with IKE Phase 1 and 2, and ASA inside/outside policy with NAT and ACLs. Legacy lab crypto is labelled as educational only." },
          { title: "Segmented design", body: "A GNS3 hospital network with per-department VLANs, a firewall edge and a planned monitoring stack. Image compatibility troubleshooting is documented." },
        ],
        note: "Older lab material uses DES, MD5 and DH group 2 because the simulator images required it. For real deployments I recommend IKEv2 with AES-256, SHA-256/384 and DH group 14 or higher. Telnet is never treated as secure administration.",
      }}
    />
  );
}
