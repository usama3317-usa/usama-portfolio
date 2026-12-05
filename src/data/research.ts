import type { ResearchItem } from "../lib/types.ts";

/**
 * Research and future development. Nothing here is a finished product.
 * Labels: Research | Proposed | In Progress | Future Direction.
 */
export const research: ResearchItem[] = [
  {
    slug: "hospital-cyber-digital-twin",
    title: "AI-CyberTwin — Hospital Cybersecurity Digital Twin",
    label: "In Progress",
    summary:
      "Final-year project direction: an isolated virtual hospital in GNS3 behind an OPNsense firewall (Cardiology, Emergency, Radiology, Laboratory, Pharmacy and Administration, with a planned server room) monitored by open-source sensors and modelled as a digital twin, so AI-assisted analysis can reason about attack paths and clinical impact using synthetic traffic only.",
    questions: [
      "Can a graph model of hospital assets explain which departments a compromise would reach first?",
      "How should technical risk be translated into clinical impact for non-technical staff?",
      "Can simulated responses be verified for residual risk before anyone acts on them?",
    ],
    approaches: [
      "GNS3 hospital topology with department segmentation",
      "Host telemetry collector, tshark and Wazuh as sensors (Suricata and Zeek as options)",
      "Neo4j / NetworkX attack-path graph",
      "Random Forest + SHAP on CSE-CIC-IDS2018 (public data)",
      "Agentic workflow with LangGraph and a configurable LLM",
      "MITRE ATT&CK mapping",
    ],
    projectSlug: "ai-cybertwin-hospital",
  },
  {
    slug: "neuro-transparent-sentinel",
    title: "Neuro-Transparent Sentinel",
    label: "Research",
    summary:
      "Explainable intrusion detection for cloud workloads: pairing a detector with explanations an analyst can check, instead of an unexplained alert score.",
    questions: [
      "Which explanation formats actually help an analyst triage faster?",
      "How stable are feature attributions across retraining?",
    ],
    approaches: ["SHAP explanations", "Tree-based classifiers", "Public IDS datasets"],
    projectSlug: "neuro-transparent-sentinel",
  },
  {
    slug: "ai-agent-security-gateway",
    title: "AI Agent Security Gateway",
    label: "Future Direction",
    summary:
      "A policy layer between AI agents and the tools they call, to log, constrain and review agent actions such as file access, network calls and command execution.",
    questions: [
      "What is the minimum policy model that blocks dangerous tool calls without breaking useful ones?",
      "How do you audit an agent's chain of actions after the fact?",
    ],
  },
  {
    slug: "autonomous-vulnerability-verification",
    title: "Autonomous Vulnerability Verification",
    label: "Future Direction",
    summary:
      "Reducing scanner false positives by re-checking findings automatically in an isolated lab, and reporting only what can be safely reproduced.",
    questions: [
      "Which finding types can be verified safely without exploitation?",
      "How do you keep verification strictly inside an authorised scope?",
    ],
  },
  {
    slug: "enterprise-attack-path-twin",
    title: "Enterprise Attack-Path / Cyber Risk Twin",
    label: "Future Direction",
    summary:
      "Extending the hospital twin idea to a generic enterprise: model assets, trust relationships and exposures as a graph, then rank the paths an attacker is most likely to take.",
    questions: [
      "Which data sources are enough to build a useful graph in a small organisation?",
      "How should paths be scored so the ranking is explainable?",
    ],
  },
  {
    slug: "android-ids",
    title: "Android Intrusion Detection",
    label: "Proposed",
    summary:
      "Exploring lightweight, on-device detection of suspicious network behaviour on Android, building on earlier Termux experiments.",
    questions: [
      "What can be observed without root access?",
      "Can a small model run on-device with acceptable battery cost?",
    ],
    projectSlug: "android-termux-security",
  },
];
