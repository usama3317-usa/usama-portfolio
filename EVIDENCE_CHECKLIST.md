# Evidence Checklist

_Generated from `src/data/projects.ts` on 2026-12-05 by `npm run docs`. Edit the data file, not this document._

Tick items off as you add real screenshots or documents. Put files in `public/images/projects/<slug>/` (or `public/documents/`), then replace the matching placeholder in `src/data/projects.ts` with an `image` or `document` entry. Redact IPs, account IDs, keys and client details first.

## Web Application Security Assessment (VAPT Report)

_Status: Completed Project · page: /projects/web-application-security-assessment_

- [ ] **Project report**: Sanitised one-page summary (severity counts and finding titles only, no target details), if the owner agrees.

## Kali Linux Security Testing Environment

_Status: Hands-on Lab · page: /projects/kali-linux-security-testing-environment_

- [ ] **VMware screenshot**: Kali VM network settings showing the host-only adapter.

## Metasploitable Vulnerable Machine Lab

_Status: Hands-on Lab · page: /projects/metasploitable-vulnerable-machine-lab_

- [x] **Linux terminal**: /images/projects/metasploitable-vulnerable-machine-lab/nmap-service-scan.webp
- [ ] **Project report**: Short walkthrough write-up of Deathnote: 1 or Predator.

## Network Discovery and Host Identification

_Status: Hands-on Lab · page: /projects/network-discovery-host-identification_

- [x] **Linux terminal**: /images/projects/metasploitable-vulnerable-machine-lab/nmap-service-scan.webp
- [ ] **Wireshark capture**: Capture of a SYN scan against one lab host.

## CEH v13 Practical Labs

_Status: Hands-on Lab · page: /projects/ceh-v13-practical-labs_

- [x] **Architecture diagram**: /images/projects/ceh-v13-practical-labs/dns-spoofing-attack-flow.webp
- [x] **Wireshark capture**: /images/projects/ceh-v13-practical-labs/wireshark-dns-analysis.webp
- [x] **Burp Suite evidence**: /images/projects/ceh-v13-practical-labs/burp-scan-summary.webp

## Controlled Vulnerability Scanning

_Status: Hands-on Lab · page: /projects/controlled-vulnerability-scanning_

- [ ] **Linux terminal**: Nikto output against a lab web server, with your notes on which findings were real.

## Web Application Security Labs

_Status: Hands-on Lab · page: /projects/web-application-security-labs_

- [ ] **Burp Suite evidence**: A Burp Repeater request/response pair for one exercise (e.g. SQLi on DVWA).
- [ ] **Application screenshot**: PortSwigger Academy progress page.

## Wireless Security Exploration

_Status: Research / Exploration · page: /projects/wireless-security-exploration_

- [ ] **Linux terminal**: Airodump-ng view of your own test network (blur other networks' names).

## Android and Termux Security Exploration

_Status: Research / Exploration · page: /projects/android-termux-security_

- [ ] **Application screenshot**: Termux session showing installed tools (no personal data).

## Wazuh SOC Home Lab

_Status: Hands-on Lab · page: /projects/wazuh-soc-home-lab_

- [ ] **Wazuh dashboard**: Agents view showing the Windows agent as Active.
- [ ] **Wazuh dashboard**: A File Integrity Monitoring event triggered by a test file change.
- [ ] **Linux terminal**: systemctl status wazuh-manager on the Ubuntu VM.

## Splunk Log Monitoring Exploration

_Status: Research / Exploration · page: /projects/splunk-log-monitoring_

- [ ] **Splunk search**: A search over Windows Security events with results.

## Enterprise LAN — STP & EtherChannel

_Status: Hands-on Lab · page: /projects/enterprise-lan-stp-etherchannel_

- [ ] **Packet Tracer screenshot**: Full topology screenshot.
- [ ] **Cisco CLI output**: show vlan brief, show interfaces trunk, show etherchannel summary.
- [ ] **Cisco CLI output**: show spanning-tree showing the root bridge per VLAN.

## Cisco Router Configuration (R3)

_Status: Hands-on Lab · page: /projects/cisco-router-r3-lab_

- [ ] **Cisco CLI output**: Original screenshot of the R3 output.

## Cisco ASA Firewall Lab

_Status: Hands-on Lab · page: /projects/cisco-asa-firewall_

- [ ] **Cisco CLI output**: show interface ip brief and show nameif from the ASA.

## Cisco Site-to-Site IPsec VPN

_Status: Hands-on Lab · page: /projects/cisco-site-to-site-ipsec-vpn_

- [ ] **Cisco CLI output**: show crypto isakmp sa and show crypto ipsec sa after a ping.

## Enterprise Hospital Network Security Infrastructure

_Status: In Progress · page: /projects/hospital-network-security_

- [ ] **GNS3 screenshot**: Screenshot of the running GNS3 topology with lab addresses blurred.
- [ ] **Cisco CLI output**: OPNsense interface summary and router show ip interface brief.
- [ ] **Own diagram file**: `public/images/projects/ai-cybertwin-hospital/ums-hospital-gns3-architecture.svg` (shown automatically once the file exists)

## GNS3 and EVE-NG Network Emulation

_Status: Hands-on Lab · page: /projects/gns3-eve-ng-network-emulation_

- [ ] **GNS3 screenshot**: GNS3 preferences showing the GNS3 VM and installed images.

## VMware Cybersecurity Home Lab

_Status: Hands-on Lab · page: /projects/vmware-cybersecurity-home-lab_

- [x] **VMware screenshot**: /images/projects/vmware-cybersecurity-home-lab/vmware-vm-library.webp
- [ ] **VMware screenshot**: Virtual Network Editor showing VMnet1 and VMnet8 (blur host-specific details).

## Linux System Administration (RHCSA)

_Status: Hands-on Lab · page: /projects/linux-system-administration_

- [ ] **Linux terminal**: A short session showing user/permission management and systemctl status of a service.

## AWS EC2 Apache Web Server

_Status: Hands-on Lab · page: /projects/aws-ec2-apache_

- [ ] **Application screenshot**: Browser showing the “Usama Rasheed” page.
- [ ] **AWS console screenshot**: Security group inbound rules.
- [ ] **Linux terminal**: systemctl status httpd on the instance.

## AWS S3 Cross-Region Replication

_Status: Hands-on Lab · page: /projects/aws-s3-cross-region-replication_

- [ ] **AWS console screenshot**: Replication rule and a replicated object.

## AWS S3 Lifecycle Management

_Status: Hands-on Lab · page: /projects/aws-s3-lifecycle-management_

- [ ] **AWS console screenshot**: Lifecycle rule summary.

## AWS S3 Static Website Hosting

_Status: Planned · page: /projects/aws-s3-static-website-hosting_


## AWS IAM — Identity and Access Management

_Status: Prototype / Report · page: /projects/aws-iam-access-control_

- [ ] **Presentation**: IAM presentation as PDF (public/documents).

## AWS Lambda Troubleshooting with CloudWatch

_Status: Hands-on Lab · page: /projects/aws-lambda-cloudwatch-troubleshooting_

- [ ] **CloudWatch logs**: Log stream showing the error (remove account IDs and ARNs).

## AWS Load Balancer and Target Group Troubleshooting

_Status: Hands-on Lab · page: /projects/aws-load-balancer-target-groups_

- [ ] **AWS console screenshot**: Target group Targets tab with health status.

## AWS CloudFormation (Infrastructure as Code)

_Status: Research / Exploration · page: /projects/aws-cloudformation-iac_

- [ ] **Architecture diagram**: A small template (no secrets) and a successful stack screenshot, when available.

## AWS EC2 Monitoring Stack

_Status: Hands-on Lab · page: /projects/aws-ec2-monitoring-stack_

- [ ] **Linux terminal**: systemctl status for nginx, mongod and zabbix-agent.

## Cloud Architecture for a Multinational Video Streaming Platform

_Status: Academic Project · page: /projects/cloud-architecture-video-streaming_

- [ ] **Architecture diagram**: Diagram from the report.
- [ ] **Project report**: Report PDF.

## MPLS Branch Uptime Monitor

_Status: Prototype / Report · page: /projects/mpls-branch-uptime-monitor_

- [ ] **Application screenshot**: Dashboard with one host online and one offline.

## SOC Packet Visualizer

_Status: Prototype / Report · page: /projects/soc-packet-visualizer_

- [ ] **Application screenshot**: The GUI while capturing traffic.

## VirtualCameraPlatform

_Status: Research / Exploration · page: /projects/virtual-camera-platform_

- [ ] **Architecture diagram**: Your diagram of the two-machine setup.

## Parallel and Distributed Computing with OpenMP

_Status: Academic Project · page: /projects/parallel-computing-openmp_

- [ ] **ML evaluation graph**: Speedup vs thread-count chart from your own measurements.

## PhishX — Explainable AI Phishing URL Detection

_Status: Academic Project · page: /projects/phishx_

- [x] **Application screenshot**: /images/projects/phishx/phishx-sandbox-1.webp
- [x] **Application screenshot**: /images/projects/phishx/phishx-sandbox-2.webp
- [x] **Application screenshot**: /images/projects/phishx/phishx-sandbox-3.webp
- [ ] **ML evaluation graph**: Confusion matrix and classification report.

## Neuro-Transparent Sentinel

_Status: Research / Exploration · page: /projects/neuro-transparent-sentinel_

- [ ] **Project report**: Research proposal or results summary.

## AI-CyberTwin — Hospital Cyber-Resilience System

_Status: In Progress · page: /projects/ai-cybertwin-hospital_

- [ ] **Project report**: Approved FYP proposal.
- [ ] **Own diagram file**: `public/images/projects/ai-cybertwin-hospital/ums-hospital-gns3-architecture.svg` (shown automatically once the file exists)

## Visual asset manifest

| Asset | Type | Classification | Path |
|---|---|---|---|
| profile-photo | Profile photo | REAL PHOTOGRAPH — BACKGROUND REPLACED | `public/images/profile/usama-rasheed.webp` |
| profile-cutout | Profile photo | REAL PHOTOGRAPH — BACKGROUND REPLACED | `public/images/profile/usama-rasheed-cutout.webp` |
| home-banner-background | Hero artwork | CONCEPTUAL VISUAL | `public/images/profile/cyber-banner-bg.svg` |
| domain-security | Domain illustration | CONCEPTUAL VISUAL | `src/data/art-specs.ts#domainArt.security` |
| domain-soc | Domain illustration | CONCEPTUAL VISUAL | `src/data/art-specs.ts#domainArt.soc` |
| domain-network | Domain illustration | CONCEPTUAL VISUAL | `src/data/art-specs.ts#domainArt.network` |
| domain-cloud | Domain illustration | CONCEPTUAL VISUAL | `src/data/art-specs.ts#domainArt.cloud` |
| domain-linux | Domain illustration | CONCEPTUAL VISUAL | `src/data/art-specs.ts#domainArt.linux` |
| domain-ai | Domain illustration | CONCEPTUAL VISUAL | `src/data/art-specs.ts#domainArt.ai` |
| domain-software | Domain illustration | CONCEPTUAL VISUAL | `src/data/art-specs.ts#domainArt.software` |
| thumb-web-application-security-assessment | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.web-application-security-assessment` |
| thumb-kali-linux-security-testing-environment | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.kali-linux-security-testing-environment` |
| thumb-metasploitable-vulnerable-machine-lab | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.metasploitable-vulnerable-machine-lab` |
| thumb-network-discovery-host-identification | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.network-discovery-host-identification` |
| thumb-ceh-v13-practical-labs | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.ceh-v13-practical-labs` |
| thumb-controlled-vulnerability-scanning | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.controlled-vulnerability-scanning` |
| thumb-web-application-security-labs | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.web-application-security-labs` |
| thumb-wireless-security-exploration | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.wireless-security-exploration` |
| thumb-android-termux-security | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.android-termux-security` |
| thumb-wazuh-soc-home-lab | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.wazuh-soc-home-lab` |
| thumb-splunk-log-monitoring | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.splunk-log-monitoring` |
| thumb-enterprise-lan-stp-etherchannel | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.enterprise-lan-stp-etherchannel` |
| thumb-cisco-router-r3-lab | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.cisco-router-r3-lab` |
| thumb-cisco-asa-firewall | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.cisco-asa-firewall` |
| thumb-cisco-site-to-site-ipsec-vpn | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.cisco-site-to-site-ipsec-vpn` |
| thumb-hospital-network-security | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.hospital-network-security` |
| thumb-gns3-eve-ng-network-emulation | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.gns3-eve-ng-network-emulation` |
| thumb-vmware-cybersecurity-home-lab | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.vmware-cybersecurity-home-lab` |
| thumb-linux-system-administration | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.linux-system-administration` |
| thumb-aws-ec2-apache | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.aws-ec2-apache` |
| thumb-aws-s3-cross-region-replication | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.aws-s3-cross-region-replication` |
| thumb-aws-s3-lifecycle-management | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.aws-s3-lifecycle-management` |
| thumb-aws-s3-static-website-hosting | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.aws-s3-static-website-hosting` |
| thumb-aws-iam-access-control | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.aws-iam-access-control` |
| thumb-aws-lambda-cloudwatch-troubleshooting | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.aws-lambda-cloudwatch-troubleshooting` |
| thumb-aws-load-balancer-target-groups | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.aws-load-balancer-target-groups` |
| thumb-aws-cloudformation-iac | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.aws-cloudformation-iac` |
| thumb-aws-ec2-monitoring-stack | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.aws-ec2-monitoring-stack` |
| thumb-cloud-architecture-video-streaming | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.cloud-architecture-video-streaming` |
| thumb-mpls-branch-uptime-monitor | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.mpls-branch-uptime-monitor` |
| thumb-soc-packet-visualizer | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.soc-packet-visualizer` |
| thumb-virtual-camera-platform | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.virtual-camera-platform` |
| thumb-parallel-computing-openmp | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.parallel-computing-openmp` |
| thumb-phishx | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.phishx` |
| thumb-neuro-transparent-sentinel | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.neuro-transparent-sentinel` |
| thumb-ai-cybertwin-hospital | Project thumbnail | CONCEPTUAL VISUAL | `src/data/art-specs.ts#projectArt.ai-cybertwin-hospital` |
| diagram-wazuh-lab | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#wazuh-lab` |
| diagram-enterprise-lan | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#enterprise-lan` |
| diagram-asa-firewall | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#asa-firewall` |
| diagram-ipsec-vpn | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#ipsec-vpn` |
| diagram-hospital-network | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#hospital-network` |
| diagram-vmware-lab | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#vmware-lab` |
| diagram-aws-ec2-apache | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#aws-ec2-apache` |
| diagram-s3-crr | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#s3-crr` |
| diagram-lambda-pipeline | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#lambda-pipeline` |
| diagram-aws-alb | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#aws-alb` |
| diagram-uptime-monitor | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#uptime-monitor` |
| diagram-packet-visualizer | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#packet-visualizer` |
| diagram-phishx-pipeline | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#phishx-pipeline` |
| diagram-cybertwin | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `src/components/diagrams/registry.tsx#cybertwin` |
| user-diagram-hospital-network-security | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `public/images/projects/ai-cybertwin-hospital/ums-hospital-gns3-architecture.svg` |
| user-diagram-ai-cybertwin-hospital | Architecture diagram | TECHNICAL ARCHITECTURE DIAGRAM | `public/images/projects/ai-cybertwin-hospital/ums-hospital-gns3-architecture.svg` |
| evidence-metasploitable-vulnerable-machine-lab-1 | Evidence screenshot | ACTUAL PROJECT EVIDENCE | `public/images/projects/metasploitable-vulnerable-machine-lab/nmap-service-scan.webp` |
| evidence-network-discovery-host-identification-1 | Evidence screenshot | ACTUAL PROJECT EVIDENCE | `public/images/projects/metasploitable-vulnerable-machine-lab/nmap-service-scan.webp` |
| evidence-ceh-v13-practical-labs-1 | Evidence screenshot | ACTUAL PROJECT EVIDENCE | `public/images/projects/ceh-v13-practical-labs/dns-spoofing-attack-flow.webp` |
| evidence-ceh-v13-practical-labs-2 | Evidence screenshot | ACTUAL PROJECT EVIDENCE | `public/images/projects/ceh-v13-practical-labs/wireshark-dns-analysis.webp` |
| evidence-ceh-v13-practical-labs-3 | Evidence screenshot | ACTUAL PROJECT EVIDENCE | `public/images/projects/ceh-v13-practical-labs/burp-scan-summary.webp` |
| evidence-vmware-cybersecurity-home-lab-1 | Evidence screenshot | ACTUAL PROJECT EVIDENCE | `public/images/projects/vmware-cybersecurity-home-lab/vmware-vm-library.webp` |
| evidence-phishx-1 | Evidence screenshot | ACTUAL PROJECT EVIDENCE | `public/images/projects/phishx/phishx-sandbox-1.webp` |
| evidence-phishx-2 | Evidence screenshot | ACTUAL PROJECT EVIDENCE | `public/images/projects/phishx/phishx-sandbox-2.webp` |
| evidence-phishx-3 | Evidence screenshot | ACTUAL PROJECT EVIDENCE | `public/images/projects/phishx/phishx-sandbox-3.webp` |
| certificate-ceh-v13 | Certificate | ACTUAL PROJECT EVIDENCE | `public/images/certificates/ceh-v13.webp` |
| certificate-rhcsa-training | Certificate | ACTUAL PROJECT EVIDENCE | `public/images/certificates/corvit-rhcsa-training.webp` |
| certificate-cybersavvy | Certificate | ACTUAL PROJECT EVIDENCE | `public/images/certificates/urducourses-cybersavvy.webp` |
| certificate-intro-to-cybersecurity | Certificate | ACTUAL PROJECT EVIDENCE | `public/images/certificates/cisco-intro-to-cybersecurity.webp` |
| certificate-foundations-of-cybersecurity | Certificate | ACTUAL PROJECT EVIDENCE | `public/images/certificates/google-foundations-of-cybersecurity.webp` |
| certificate-play-it-safe | Certificate | ACTUAL PROJECT EVIDENCE | `public/images/certificates/google-play-it-safe.webp` |
| certificate-connect-and-protect | Certificate | ACTUAL PROJECT EVIDENCE | `public/images/certificates/google-connect-and-protect.webp` |
