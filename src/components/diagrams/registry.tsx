import type { DiagramKey } from "@/lib/types";
import type { DiagramSpec } from "./topology";

/**
 * TECHNICAL ARCHITECTURE DIAGRAMS drawn in code from project notes.
 * They illustrate the design; they are NOT screenshots of the real lab.
 * The site captions every diagram with its classification.
 */
export const diagrams: Record<DiagramKey, DiagramSpec> = {
  "enterprise-lan": {
    title: "Enterprise LAN with STP and EtherChannel",
    description:
      "A Layer 3 distribution switch acts as STP root and routes between VLAN 10 and VLAN 20. Two access switches connect to it over EtherChannel trunks. A redundant link between access switches is blocked by STP. Hosts sit in VLAN 10 and VLAN 20.",
    width: 820,
    height: 430,
    zones: [
      { x: 20, y: 300, w: 380, h: 115, label: "Access block 1", tone: "neutral" },
      { x: 420, y: 300, w: 380, h: 115, label: "Access block 2", tone: "neutral" },
    ],
    nodes: [
      { id: "dsw", x: 410, y: 60, label: "Distribution L3", sub: "STP root · SVIs", icon: "l3switch", tone: "brand", w: 170 },
      { id: "asw1", x: 210, y: 210, label: "Access SW 1", sub: "access + trunk", icon: "switch", tone: "accent" },
      { id: "asw2", x: 610, y: 210, label: "Access SW 2", sub: "access + trunk", icon: "switch", tone: "accent" },
      { id: "pc1", x: 120, y: 365, label: "Host", sub: "VLAN 10", icon: "pc", w: 140 },
      { id: "pc2", x: 300, y: 365, label: "Host", sub: "VLAN 20", icon: "pc", w: 140 },
      { id: "pc3", x: 520, y: 365, label: "Host", sub: "VLAN 10", icon: "pc", w: 140 },
      { id: "pc4", x: 700, y: 365, label: "Host", sub: "VLAN 20", icon: "pc", w: 140 },
    ],
    edges: [
      { from: "dsw", to: "asw1", style: "bundle", label: "Port-channel · 802.1Q trunk", tone: "brand" },
      { from: "dsw", to: "asw2", style: "bundle", label: "Port-channel · 802.1Q trunk", tone: "brand" },
      { from: "asw1", to: "asw2", style: "dashed", label: "redundant · STP blocking", tone: "warn" },
      { from: "asw1", to: "pc1" },
      { from: "asw1", to: "pc2" },
      { from: "asw2", to: "pc3" },
      { from: "asw2", to: "pc4" },
    ],
  },

  "ipsec-vpn": {
    title: "IPsec site-to-site VPN",
    description:
      "Site A LAN connects to edge router R1, which crosses a transit router to edge router R2 and Site B LAN. An IPsec tunnel built with IKE Phase 1 and Phase 2 protects traffic between R1 and R2.",
    width: 820,
    height: 310,
    zones: [
      { x: 15, y: 160, w: 300, h: 135, label: "Site A", tone: "brand" },
      { x: 505, y: 160, w: 300, h: 135, label: "Site B", tone: "brand" },
    ],
    nodes: [
      { id: "lanA", x: 95, y: 240, label: "LAN A", sub: "crypto ACL src", icon: "pc", w: 140 },
      { id: "r1", x: 245, y: 240, label: "R1", sub: "crypto map", icon: "router", tone: "brand", w: 120 },
      { id: "isp", x: 410, y: 240, label: "Transit", sub: "untrusted", icon: "router", w: 130 },
      { id: "r2", x: 575, y: 240, label: "R2", sub: "crypto map", icon: "router", tone: "brand", w: 120 },
      { id: "lanB", x: 725, y: 240, label: "LAN B", sub: "crypto ACL dst", icon: "pc", w: 140 },
    ],
    edges: [
      { from: "lanA", to: "r1" },
      { from: "r1", to: "isp" },
      { from: "isp", to: "r2" },
      { from: "r2", to: "lanB" },
      { from: "r1", to: "r2", arc: 150, style: "dashed", tone: "accent", label: "IPsec tunnel · IKE P1 → P2" },
    ],
  },

  "wazuh-lab": {
    title: "Wazuh SOC home lab",
    description:
      "A Windows endpoint running the Wazuh agent sends events to a Wazuh manager on Ubuntu inside an isolated VMware network. The analyst reviews alerts in the Wazuh dashboard.",
    width: 820,
    height: 260,
    zones: [{ x: 20, y: 40, w: 560, h: 190, label: "VMware isolated network", tone: "accent", dashed: true }],
    nodes: [
      { id: "win", x: 160, y: 145, label: "Windows endpoint", sub: "Wazuh agent · FIM", icon: "pc", tone: "accent", w: 190 },
      { id: "mgr", x: 440, y: 145, label: "Wazuh manager", sub: "Ubuntu · rules", icon: "server", tone: "brand", w: 180 },
      { id: "ana", x: 700, y: 145, label: "Analyst", sub: "Wazuh dashboard", icon: "dashboard", w: 170 },
    ],
    edges: [
      { from: "win", to: "mgr", arrow: true, tone: "brand", label: "events · 1514/tcp" },
      { from: "mgr", to: "ana", arrow: true, label: "alerts" },
    ],
  },

  "vmware-lab": {
    title: "VMware cybersecurity home lab",
    description:
      "A Windows 11 Pro host runs VMware Workstation Pro. VMnet8 NAT gives server and simulator VMs internet access through the host. VMnet1 host-only isolates the Kali attacker and vulnerable targets with no internet route.",
    width: 820,
    height: 450,
    zones: [
      { x: 20, y: 165, w: 380, h: 270, label: "VMnet8 · NAT", tone: "accent" },
      { x: 420, y: 165, w: 380, h: 270, label: "VMnet1 · Host-only (isolated)", tone: "brand" },
    ],
    nodes: [
      { id: "net", x: 110, y: 60, label: "Internet", icon: "internet", w: 140 },
      { id: "host", x: 410, y: 60, label: "Windows 11 Pro host", sub: "VMware Workstation Pro", icon: "server", tone: "neutral", w: 230 },
      { id: "nat", x: 210, y: 220, label: "VMnet8", sub: "NAT", icon: "switch", tone: "accent", w: 130, h: 48 },
      { id: "ho", x: 610, y: 220, label: "VMnet1", sub: "host-only", icon: "switch", tone: "brand", w: 130, h: 48 },
      { id: "ubu", x: 110, y: 310, label: "Ubuntu", sub: "Wazuh manager", icon: "server", w: 160 },
      { id: "cent", x: 300, y: 310, label: "CentOS 8", sub: "Linux admin", icon: "server", w: 160 },
      { id: "sim", x: 205, y: 395, label: "GNS3 VM / EVE-NG", sub: "simulators", icon: "router", w: 200 },
      { id: "kali", x: 510, y: 310, label: "Kali Linux", sub: "attacker", icon: "terminal", tone: "accent", w: 160 },
      { id: "meta", x: 700, y: 310, label: "Metasploitable", sub: "vulnerable", icon: "server", tone: "warn", w: 170 },
      { id: "win", x: 605, y: 395, label: "Windows 7 / 10", sub: "targets · agents", icon: "pc", w: 190 },
    ],
    edges: [
      { from: "host", to: "net", label: "NAT out" },
      { from: "nat", to: "host", tone: "accent" },
      { from: "nat", to: "ubu" },
      { from: "nat", to: "cent" },
      { from: "nat", to: "sim" },
      { from: "ho", to: "kali", tone: "brand" },
      { from: "ho", to: "meta", tone: "brand" },
      { from: "ho", to: "win", tone: "brand" },
    ],
  },

  "hospital-network": {
    title: "UMS Hospital network (GNS3 build plan)",
    description:
      "A NAT uplink reaches an OPNsense edge firewall. Behind it, primary and backup Cisco 7200 routers connect to an L3 core switch and an L2 core switch, which fans out to six department access switches with five endpoints each. A server aggregation switch feeds four planned racks. A Kali VM sits in a separate, unlinked attack lab, and telemetry is captured on the Windows host outside GNS3.",
    width: 820,
    height: 520,
    zones: [
      { x: 15, y: 395, w: 790, h: 115, label: "Department access switches (VLANs pending)", tone: "brand" },
      { x: 600, y: 160, w: 205, h: 120, label: "Server room (planned)", tone: "planned", dashed: true },
    ],
    nodes: [
      { id: "inet", x: 410, y: 36, label: "NAT uplink", icon: "internet", w: 150, h: 44 },
      { id: "fw", x: 410, y: 108, label: "OPNsense 26.7", sub: "edge firewall", icon: "firewall", tone: "warn", w: 190 },
      { id: "r1", x: 300, y: 185, label: "R1 primary", sub: "Cisco 7200", icon: "router", tone: "accent", w: 160 },
      { id: "r2", x: 500, y: 185, label: "R2 backup", sub: "failover planned", icon: "router", tone: "planned", w: 160 },
      { id: "l3", x: 410, y: 262, label: "Core L3 switch", sub: "routing not verified", icon: "l3switch", tone: "brand", w: 200 },
      { id: "l2", x: 410, y: 338, label: "Core L2 switch", sub: "IOU L2", icon: "switch", tone: "brand", w: 180 },
      { id: "srv", x: 702, y: 220, label: "Server aggregation", sub: "4 racks · 12 servers", icon: "server", tone: "planned", w: 180 },
      { id: "kali", x: 118, y: 185, label: "Attack lab", sub: "Kali · isolated", icon: "terminal", w: 170 },
      { id: "mon", x: 118, y: 285, label: "Host telemetry", sub: "collector · tshark", icon: "sensor", tone: "planned", w: 180 },
      { id: "d1", x: 85, y: 450, label: "Cardiology", icon: "activity", w: 120, h: 38 },
      { id: "d2", x: 212, y: 450, label: "Emergency", icon: "activity", w: 120, h: 38 },
      { id: "d3", x: 339, y: 450, label: "Radiology", icon: "pc", w: 120, h: 38 },
      { id: "d4", x: 466, y: 450, label: "Laboratory", icon: "activity", w: 120, h: 38 },
      { id: "d5", x: 593, y: 450, label: "Pharmacy", icon: "activity", w: 120, h: 38 },
      { id: "d6", x: 728, y: 450, label: "Administration", icon: "users", w: 140, h: 38 },
    ],
    edges: [
      { from: "inet", to: "fw" },
      { from: "fw", to: "r1", tone: "warn" },
      { from: "fw", to: "r2", tone: "warn", style: "dashed" },
      { from: "r1", to: "l3", tone: "accent" },
      { from: "r2", to: "l3", style: "dashed", tone: "planned" },
      { from: "l3", to: "l2", tone: "brand" },
      { from: "l3", to: "srv", style: "dashed", tone: "planned", label: "planned" },
      { from: "mon", to: "l2", style: "dashed", tone: "planned", label: "captures" },
      { from: "l2", to: "d3", tone: "brand" },
      { from: "l2", to: "d4", tone: "brand" },
    ],
  },

  "aws-alb": {
    title: "AWS load balancer with target group health checks",
    description:
      "Clients reach an application load balancer, which forwards requests only to EC2 targets in the target group that pass health checks. An unhealthy target receives no traffic.",
    width: 820,
    height: 300,
    zones: [
      { x: 200, y: 20, w: 605, h: 265, label: "VPC", tone: "accent", dashed: true },
      { x: 480, y: 55, w: 310, h: 215, label: "Target group", tone: "brand" },
    ],
    nodes: [
      { id: "users", x: 95, y: 160, label: "Clients", sub: "HTTP", icon: "users", w: 140 },
      { id: "alb", x: 335, y: 160, label: "Load balancer", sub: "listener :80", icon: "switch", tone: "accent", w: 180 },
      { id: "ec2a", x: 635, y: 120, label: "EC2 target A", sub: "healthy", icon: "server", tone: "brand", w: 170 },
      { id: "ec2b", x: 635, y: 220, label: "EC2 target B", sub: "unhealthy / draining", icon: "server", tone: "warn", w: 200 },
    ],
    edges: [
      { from: "users", to: "alb", arrow: true },
      { from: "alb", to: "ec2a", arrow: true, tone: "brand", label: "health check ✓" },
      { from: "alb", to: "ec2b", style: "dashed", tone: "warn", label: "health check ✗" },
    ],
  },

  "aws-ec2-apache": {
    title: "EC2 Apache web server",
    description:
      "A visitor reaches an Amazon Linux EC2 instance running Apache on port 80. The administrator connects over SSH on port 22, allowed only from the administrator's IP. A security group surrounds the instance.",
    width: 820,
    height: 290,
    zones: [
      { x: 330, y: 25, w: 475, h: 250, label: "VPC · public subnet", tone: "accent", dashed: true },
      { x: 420, y: 75, w: 360, h: 170, label: "Security group", tone: "brand" },
    ],
    nodes: [
      { id: "visitor", x: 130, y: 95, label: "Visitor", sub: "browser", icon: "users", w: 150 },
      { id: "admin", x: 130, y: 210, label: "Administrator", sub: "SSH key pair", icon: "key", w: 170 },
      { id: "ec2", x: 600, y: 165, label: "EC2 · Amazon Linux", sub: "Apache httpd", icon: "server", tone: "brand", w: 210 },
    ],
    edges: [
      { from: "visitor", to: "ec2", arrow: true, tone: "brand", label: "HTTP :80 · 0.0.0.0/0" },
      { from: "admin", to: "ec2", arrow: true, tone: "warn", label: "SSH :22 · admin IP only" },
    ],
  },

  "s3-crr": {
    title: "S3 cross-region replication",
    description:
      "Objects uploaded to a versioned source bucket in region A are replicated by a replication rule to a versioned destination bucket in region B. S3 assumes a replication IAM role to do this.",
    width: 820,
    height: 270,
    zones: [
      { x: 200, y: 115, w: 250, h: 140, label: "Region A", tone: "accent" },
      { x: 560, y: 115, w: 250, h: 140, label: "Region B", tone: "brand" },
    ],
    nodes: [
      { id: "up", x: 90, y: 190, label: "Upload", sub: "object", icon: "users", w: 130 },
      { id: "src", x: 325, y: 190, label: "Source bucket", sub: "versioning on", icon: "bucket", tone: "accent", w: 190 },
      { id: "dst", x: 685, y: 190, label: "Destination", sub: "versioning on", icon: "bucket", tone: "brand", w: 190 },
      { id: "role", x: 505, y: 45, label: "Replication role", sub: "IAM · least privilege", icon: "key", tone: "warn", w: 210 },
    ],
    edges: [
      { from: "up", to: "src", arrow: true },
      { from: "src", to: "dst", arrow: true, tone: "brand", label: "replication rule" },
      { from: "role", to: "src", style: "dashed", tone: "warn" },
      { from: "role", to: "dst", style: "dashed", tone: "warn" },
    ],
  },

  "phishx-pipeline": {
    title: "PhishX machine learning pipeline",
    description:
      "PhiUSIIL dataset, then cleaning and missing value handling, then MinMaxScaler and SMOTE, then training and comparing XGBoost, Random Forest and Decision Tree, then a Flask JSON API for scoring URLs.",
    width: 820,
    height: 250,
    nodes: [
      { id: "d", x: 140, y: 70, label: "PhiUSIIL", sub: "URL dataset", icon: "db", tone: "accent", w: 200 },
      { id: "c", x: 410, y: 70, label: "Preprocess", sub: "clean · impute", icon: "doc", w: 200 },
      { id: "s", x: 680, y: 70, label: "Scale & balance", sub: "MinMaxScaler · SMOTE", icon: "activity", w: 210 },
      { id: "m", x: 275, y: 185, label: "Train & compare", sub: "XGBoost · RF · DT", icon: "brain", tone: "brand", w: 210 },
      { id: "a", x: 590, y: 185, label: "Flask API", sub: "JSON URL scoring", icon: "server", tone: "accent", w: 200 },
    ],
    edges: [
      { from: "d", to: "c", arrow: true },
      { from: "c", to: "s", arrow: true },
      { from: "s", to: "m", arrow: true },
      { from: "m", to: "a", arrow: true, tone: "brand", label: "best model" },
    ],
  },

  "uptime-monitor": {
    title: "MPLS branch uptime monitor",
    description:
      "A Node.js and Express server pings a Windows host, a Windows test machine and an Android device, then pushes live status to a browser dashboard over Socket.IO, which beeps when a host goes offline.",
    width: 820,
    height: 280,
    zones: [{ x: 15, y: 15, w: 230, h: 250, label: "Monitored endpoints", tone: "neutral" }],
    nodes: [
      { id: "e1", x: 130, y: 80, label: "Windows host", icon: "pc", w: 190, h: 46 },
      { id: "e2", x: 130, y: 150, label: "Windows test PC", icon: "pc", w: 190, h: 46 },
      { id: "e3", x: 130, y: 220, label: "Android device", icon: "phone", w: 190, h: 46 },
      { id: "srv", x: 430, y: 150, label: "Node.js server", sub: "Express · ping loop", icon: "server", tone: "brand", w: 200 },
      { id: "ui", x: 690, y: 150, label: "Live dashboard", sub: "Socket.IO · beep", icon: "dashboard", tone: "accent", w: 200 },
    ],
    edges: [
      { from: "srv", to: "e1", arrow: true, label: "ICMP" },
      { from: "srv", to: "e2", arrow: true },
      { from: "srv", to: "e3", arrow: true },
      { from: "srv", to: "ui", arrow: true, tone: "accent", label: "status events" },
    ],
  },

  cybertwin: {
    title: "AI-CyberTwin proposed architecture",
    description:
      "Proposed, final-year project in progress: the UMS Hospital in GNS3 (OPNsense edge firewall, Cardiology, Emergency, Radiology, Laboratory, Pharmacy and Administration) generates synthetic traffic. A host-side telemetry collector, tshark and a planned Wazuh SIEM feed a Neo4j and NetworkX digital twin; an AI reasoning layer with LangGraph maps attack paths to MITRE ATT&CK; a React and FastAPI SOC dashboard shows technical and clinical impact and simulated responses.",
    width: 820,
    height: 330,
    zones: [{ x: 15, y: 15, w: 790, h: 300, label: "Proposed — FYP in development · synthetic data only", tone: "planned", dashed: true }],
    nodes: [
      { id: "sim", x: 130, y: 95, label: "Hospital sim", sub: "GNS3 · OPNsense · 6 depts", icon: "router", tone: "accent", w: 200 },
      { id: "traffic", x: 130, y: 175, label: "Synthetic traffic", sub: "public datasets", icon: "activity", tone: "planned", w: 200 },
      { id: "ids", x: 130, y: 255, label: "Sensors", sub: "collector · tshark · Wazuh", icon: "sensor", tone: "planned", w: 200 },
      { id: "twin", x: 410, y: 135, label: "Digital twin", sub: "Neo4j · NetworkX", icon: "db", tone: "planned", w: 200 },
      { id: "ai", x: 410, y: 235, label: "AI reasoning", sub: "LangGraph · RF + SHAP", icon: "brain", tone: "planned", w: 200 },
      { id: "soc", x: 680, y: 135, label: "SOC dashboard", sub: "React · FastAPI", icon: "dashboard", tone: "planned", w: 200 },
      { id: "rep", x: 680, y: 235, label: "Impact & report", sub: "ATT&CK · residual risk", icon: "doc", tone: "planned", w: 200 },
    ],
    edges: [
      { from: "sim", to: "traffic", arrow: true, tone: "planned" },
      { from: "traffic", to: "ids", arrow: true, tone: "planned" },
      { from: "ids", to: "twin", arrow: true, tone: "planned", label: "events" },
      { from: "twin", to: "ai", arrow: true, tone: "planned" },
      { from: "twin", to: "soc", arrow: true, tone: "planned" },
      { from: "ai", to: "rep", arrow: true, tone: "planned" },
    ],
  },

  "asa-firewall": {
    title: "Cisco ASA firewall lab",
    description:
      "An inside LAN at security level 100 connects to the ASA inside interface. The ASA applies NAT and access control lists before traffic leaves through the outside interface at security level 0 toward an outside router and network. Management access uses SSH rather than Telnet.",
    width: 820,
    height: 260,
    zones: [
      { x: 15, y: 60, w: 270, h: 180, label: "Inside · security-level 100", tone: "brand" },
      { x: 535, y: 60, w: 270, h: 180, label: "Outside · security-level 0", tone: "warn" },
    ],
    nodes: [
      { id: "pc", x: 150, y: 125, label: "Inside hosts", sub: "LAN", icon: "pc", tone: "brand", w: 180 },
      { id: "adm", x: 150, y: 200, label: "Admin", sub: "SSH management", icon: "key", w: 180 },
      { id: "asa", x: 410, y: 160, label: "ASA 8.4(2)", sub: "NAT · ACL · stateful", icon: "firewall", tone: "accent", w: 180, h: 64 },
      { id: "out", x: 670, y: 125, label: "Outside router", sub: "upstream", icon: "router", w: 180 },
      { id: "net", x: 670, y: 200, label: "Outside network", icon: "internet", w: 180 },
    ],
    edges: [
      { from: "pc", to: "asa", arrow: true, tone: "brand", label: "inside" },
      { from: "adm", to: "asa", style: "dashed" },
      { from: "asa", to: "out", arrow: true, tone: "warn", label: "outside · NAT" },
      { from: "out", to: "net" },
    ],
  },

  "packet-visualizer": {
    title: "SOC Packet Visualizer",
    description:
      "Implemented: Scapy captures packets on a lab interface, the parser extracts protocol and size fields, and a PyQt5 window draws live PyQtGraph plots. Explored only: anomaly detection models, shown dashed.",
    width: 820,
    height: 250,
    nodes: [
      { id: "nic", x: 110, y: 90, label: "Lab interface", sub: "own traffic", icon: "switch", w: 170 },
      { id: "cap", x: 320, y: 90, label: "Scapy capture", sub: "sniff()", icon: "sensor", tone: "accent", w: 170 },
      { id: "parse", x: 520, y: 90, label: "Parser", sub: "proto · size · src/dst", icon: "doc", w: 170 },
      { id: "ui", x: 710, y: 90, label: "PyQt5 UI", sub: "PyQtGraph live", icon: "dashboard", tone: "brand", w: 170 },
      { id: "ml", x: 520, y: 195, label: "Anomaly models", sub: "explored only", icon: "brain", tone: "planned", w: 190 },
    ],
    edges: [
      { from: "nic", to: "cap", arrow: true },
      { from: "cap", to: "parse", arrow: true, tone: "accent" },
      { from: "parse", to: "ui", arrow: true, tone: "brand", label: "plots" },
      { from: "parse", to: "ml", style: "dashed", tone: "planned", label: "explored" },
    ],
  },

  "lambda-pipeline": {
    title: "ResizeAndCopyImage Lambda flow",
    description:
      "Intended flow: an image uploaded to a source S3 bucket triggers the ResizeAndCopyImage Lambda function, which should write a resized copy to a destination bucket. Execution logs go to CloudWatch Logs, where the execution issue was investigated.",
    width: 820,
    height: 260,
    nodes: [
      { id: "src", x: 120, y: 80, label: "Source S3", sub: "image upload", icon: "bucket", tone: "accent", w: 180 },
      { id: "fn", x: 410, y: 80, label: "ResizeAndCopyImage", sub: "Lambda · failed run", icon: "function", tone: "warn", w: 230 },
      { id: "dst", x: 700, y: 80, label: "Destination S3", sub: "resized copy", icon: "bucket", tone: "planned", w: 190 },
      { id: "cw", x: 410, y: 200, label: "CloudWatch Logs", sub: "error investigated", icon: "logs", tone: "brand", w: 210 },
    ],
    edges: [
      { from: "src", to: "fn", arrow: true, label: "trigger" },
      { from: "fn", to: "dst", arrow: true, style: "dashed", tone: "planned", label: "expected" },
      { from: "fn", to: "cw", arrow: true, tone: "brand", label: "logs" },
    ],
  },
};
