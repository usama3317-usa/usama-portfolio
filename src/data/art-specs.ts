/**
 * Original topic visuals, drawn in code by src/components/art/art-canvas.tsx.
 * Classification: CONCEPTUAL VISUAL. These are not screenshots and not AI-generated images.
 * Each spec picks a composition ("motif") and up to three icons; the slug seeds the layout,
 * so no two projects look the same. Replace any of them later by adding a real image to the project.
 */

export type ArtMotif =
  | "topology" | "tunnel" | "radar" | "shield" | "pipeline" | "stack" | "wave" | "graph" | "cloud" | "segments" | "firewall" | "replicate";

export type ArtIcon =
  | "shield" | "shieldCheck" | "bug" | "scan" | "radar" | "target" | "terminal" | "server" | "network" | "router"
  | "firewall" | "lock" | "key" | "wifi" | "smartphone" | "activity" | "eye" | "doc" | "cloud" | "db" | "bucket"
  | "function" | "layers" | "cpu" | "globe" | "brain" | "share" | "gauge" | "monitor" | "video" | "camera"
  | "hospital" | "users" | "logs" | "search" | "wrench" | "branch" | "boxes" | "drive" | "timer" | "bell" | "chart"
  | "workflow" | "fingerprint" | "waypoints" | "cable" | "container";

export interface ArtSpec {
  motif: ArtMotif;
  icons: [ArtIcon, ...ArtIcon[]];
  /** Plain-language description used as alt text. */
  alt: string;
}

export const projectArt: Record<string, ArtSpec> = {
  "web-application-security-assessment": { motif: "shield", icons: ["shieldCheck", "globe", "doc"], alt: "Shield over a web page with a report, representing an authorised web application assessment." },
  "kali-linux-security-testing-environment": { motif: "stack", icons: ["terminal", "layers", "wrench"], alt: "Stacked layers with a terminal icon, representing a prepared security-testing workstation." },
  "metasploitable-vulnerable-machine-lab": { motif: "radar", icons: ["target", "server", "bug"], alt: "Radar focusing on a server target, representing an isolated vulnerable-machine lab." },
  "network-discovery-host-identification": { motif: "radar", icons: ["radar", "monitor", "search"], alt: "Radar sweep with discovered hosts, representing network discovery." },
  "ceh-v13-practical-labs": { motif: "tunnel", icons: ["terminal", "eye", "bug"], alt: "Traffic passing through an interception point, representing man-in-the-middle and DNS-spoofing labs."},
  "controlled-vulnerability-scanning": { motif: "radar", icons: ["scan", "server", "bug"], alt: "Scanning sweep over lab hosts, representing controlled vulnerability scanning." },
  "web-application-security-labs": { motif: "shield", icons: ["globe", "bug", "lock"], alt: "Web application protected by a shield, representing OWASP practice labs." },
  "wireless-security-exploration": { motif: "wave", icons: ["wifi", "radar", "lock"], alt: "Radio waves with a lock, representing wireless security exploration." },
  "android-termux-security": { motif: "stack", icons: ["smartphone", "terminal", "shield"], alt: "Mobile device with a terminal layer, representing Android and Termux exploration." },
  "wazuh-soc-home-lab": { motif: "wave", icons: ["eye", "monitor", "bell"], alt: "Telemetry lines flowing to a monitoring eye, representing endpoint monitoring with Wazuh." },
  "splunk-log-monitoring": { motif: "wave", icons: ["logs", "search", "chart"], alt: "Log lines and a search icon, representing log monitoring exploration." },
  "enterprise-lan-stp-etherchannel": { motif: "topology", icons: ["network", "layers", "cable"], alt: "Three-tier switched network with a redundant link, representing STP and EtherChannel." },
  "cisco-router-r3-lab": { motif: "topology", icons: ["router", "network", "waypoints"], alt: "Routers linked across networks, representing router configuration." },
  "cisco-asa-firewall": { motif: "firewall", icons: ["firewall", "lock", "globe"], alt: "Firewall between inside and outside networks, representing an ASA lab." },
  "cisco-site-to-site-ipsec-vpn": { motif: "tunnel", icons: ["lock", "router", "key"], alt: "Two sites joined by an encrypted tunnel, representing a site-to-site IPsec VPN." },
  "hospital-network-security": { motif: "segments", icons: ["hospital", "network", "firewall"], alt: "Segmented department networks around a core, representing a hospital network design." },
  "gns3-eve-ng-network-emulation": { motif: "topology", icons: ["boxes", "router", "network"], alt: "Emulated routers and switches, representing GNS3 and EVE-NG emulation." },
  "vmware-cybersecurity-home-lab": { motif: "stack", icons: ["layers", "server", "network"], alt: "Stacked virtual machines on a host, representing a VMware lab." },
  "linux-system-administration": { motif: "stack", icons: ["terminal", "users", "drive"], alt: "Server layers with users and storage, representing Linux administration." },
  "aws-ec2-apache": { motif: "cloud", icons: ["server", "globe", "shield"], alt: "Web server inside a cloud boundary, representing an EC2 web server." },
  "aws-s3-cross-region-replication": { motif: "replicate", icons: ["bucket", "globe", "key"], alt: "Two storage buckets in separate regions with a replication arrow." },
  "aws-s3-lifecycle-management": { motif: "pipeline", icons: ["bucket", "timer", "drive"], alt: "Storage objects moving through lifecycle stages over time." },
  "aws-s3-static-website-hosting": { motif: "cloud", icons: ["bucket", "globe"], alt: "Storage bucket serving a website, representing planned static hosting." },
  "aws-iam-access-control": { motif: "shield", icons: ["fingerprint", "users", "key"], alt: "Identity, users and keys, representing IAM access control." },
  "aws-lambda-cloudwatch-troubleshooting": { motif: "pipeline", icons: ["function", "logs", "search"], alt: "Function and log stages, representing Lambda troubleshooting with logs." },
  "aws-load-balancer-target-groups": { motif: "topology", icons: ["share", "server", "activity"], alt: "Traffic distributed to healthy servers, representing load balancing." },
  "aws-cloudformation-iac": { motif: "stack", icons: ["doc", "layers", "cloud"], alt: "A template producing stacked infrastructure, representing infrastructure as code." },
  "aws-ec2-monitoring-stack": { motif: "wave", icons: ["gauge", "server", "db"], alt: "Metrics from a server and database, representing a monitoring stack." },
  "cloud-architecture-video-streaming": { motif: "cloud", icons: ["video", "globe", "db"], alt: "Video delivered globally from the cloud, representing a streaming architecture." },
  "mpls-branch-uptime-monitor": { motif: "wave", icons: ["activity", "bell", "monitor"], alt: "Heartbeat line with an alert bell, representing uptime monitoring." },
  "soc-packet-visualizer": { motif: "wave", icons: ["chart", "cable", "eye"], alt: "Live packet plots, representing a packet visualizer." },
  "virtual-camera-platform": { motif: "pipeline", icons: ["camera", "video", "cpu"], alt: "Camera frames passing through processing stages." },
  "parallel-computing-openmp": { motif: "pipeline", icons: ["cpu", "workflow", "timer"], alt: "Parallel processing lanes, representing OpenMP parallelism." },
  phishx: { motif: "pipeline", icons: ["brain", "globe", "shieldCheck"], alt: "URLs passing through a model to a safety verdict, representing phishing URL detection." },
  "neuro-transparent-sentinel": { motif: "graph", icons: ["brain", "eye", "cloud"], alt: "Explainable model graph watching cloud traffic, representing explainable intrusion detection research." },
  "ai-cybertwin-hospital": { motif: "graph", icons: ["hospital", "brain", "share"], alt: "Hospital assets modelled as a graph, representing a cyber digital twin." },
};

/** Domain illustrations used on the home page and domain pages. */
export const domainArt: Record<string, ArtSpec> = {
  security: { motif: "shield", icons: ["shield", "bug", "target"], alt: "Shield with threat and target markers, representing offensive and defensive security." },
  soc: { motif: "wave", icons: ["eye", "bell", "logs"], alt: "Telemetry signals and alerts, representing security operations." },
  network: { motif: "topology", icons: ["router", "network", "firewall"], alt: "Routers, switches and a firewall in a segmented topology." },
  cloud: { motif: "cloud", icons: ["cloud", "server", "bucket"], alt: "Compute and storage inside a cloud security boundary." },
  linux: { motif: "stack", icons: ["terminal", "layers", "server"], alt: "Virtual machines stacked on a Linux host." },
  ai: { motif: "graph", icons: ["brain", "share", "eye"], alt: "A connected model graph, representing AI-assisted security research." },
  software: { motif: "pipeline", icons: ["workflow", "monitor", "activity"], alt: "Processing stages feeding a live dashboard, representing software and automation." },
};
