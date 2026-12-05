import {
  Activity, Archive, BrainCircuit, BrickWall, Cloud, Database, FileText, Globe, KeyRound, Layers,
  LayoutDashboard, Monitor, Network, Radar, Router, ScrollText, Server, Smartphone, SquareFunction,
  Terminal, Users, type LucideIcon,
} from "lucide-react";

/**
 * Data-driven SVG topology renderer.
 * Every diagram on the site is plain data (nodes, edges, zones) so it stays crisp at any size,
 * is readable by screen readers, and can be edited without design tools.
 */

export type NodeIcon =
  | "router" | "switch" | "l3switch" | "firewall" | "server" | "pc" | "cloud" | "internet" | "db"
  | "bucket" | "function" | "sensor" | "terminal" | "phone" | "brain" | "doc" | "users" | "key"
  | "logs" | "dashboard" | "activity";

const ICONS: Record<NodeIcon, LucideIcon> = {
  router: Router, switch: Network, l3switch: Layers, firewall: BrickWall, server: Server, pc: Monitor,
  cloud: Cloud, internet: Globe, db: Database, bucket: Archive, function: SquareFunction, sensor: Radar,
  terminal: Terminal, phone: Smartphone, brain: BrainCircuit, doc: FileText, users: Users, key: KeyRound,
  logs: ScrollText, dashboard: LayoutDashboard, activity: Activity,
};

type Tone = "brand" | "accent" | "neutral" | "warn" | "planned";

export interface DNode {
  id: string;
  x: number; // centre
  y: number; // centre
  label: string;
  sub?: string;
  icon: NodeIcon;
  tone?: Tone;
  w?: number;
  h?: number;
}

export interface DEdge {
  from: string;
  to: string;
  label?: string;
  style?: "solid" | "dashed" | "bundle";
  /** Draw as an arc above the nodes (e.g. VPN tunnel). Value = arc height in px. */
  arc?: number;
  arrow?: boolean;
  tone?: Tone;
}

export interface DZone {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  tone?: Tone;
  dashed?: boolean;
}

export interface DiagramSpec {
  title: string;
  description: string;
  width: number;
  height: number;
  nodes: DNode[];
  edges: DEdge[];
  zones?: DZone[];
}

/* Light palette: emerald = primary / secured, cyan = secondary / network & cloud. */
const toneFill: Record<Tone, { fill: string; stroke: string; icon: string; text: string }> = {
  brand: { fill: "#ecfdf5", stroke: "#6ee7b7", icon: "#047857", text: "#0f172a" },
  accent: { fill: "#ecfeff", stroke: "#67e8f9", icon: "#0e7490", text: "#0f172a" },
  neutral: { fill: "#ffffff", stroke: "#cbd5e1", icon: "#334155", text: "#0f172a" },
  warn: { fill: "#fffbeb", stroke: "#fbbf24", icon: "#b45309", text: "#0f172a" },
  planned: { fill: "#f8fafc", stroke: "#94a3b8", icon: "#64748b", text: "#334155" },
};

const zoneTone: Record<Tone, { fill: string; stroke: string; text: string }> = {
  brand: { fill: "#f3fdf8", stroke: "#a7f3d0", text: "#065f46" },
  accent: { fill: "#f2fdff", stroke: "#a5f3fc", text: "#155e75" },
  neutral: { fill: "#f8fafc", stroke: "#e2e8f0", text: "#334155" },
  warn: { fill: "#fffcf2", stroke: "#fde68a", text: "#92400e" },
  planned: { fill: "#fafbfc", stroke: "#cbd5e1", text: "#475569" },
};

const edgeColor: Record<Tone, string> = {
  brand: "#059669",
  accent: "#0891b2",
  neutral: "#94a3b8",
  warn: "#d97706",
  planned: "#94a3b8",
};

function size(n: DNode) {
  return { w: n.w ?? 148, h: n.h ?? 58 };
}

/** Point where the segment from `a` toward `b` leaves the box of `a`. */
function exitPoint(a: DNode, b: DNode) {
  const { w, h } = size(a);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (dx === 0 && dy === 0) return { x: a.x, y: a.y };
  const tx = dx === 0 ? Infinity : w / 2 / Math.abs(dx);
  const ty = dy === 0 ? Infinity : h / 2 / Math.abs(dy);
  const t = Math.min(tx, ty);
  return { x: a.x + dx * t, y: a.y + dy * t };
}

export function Topology({ spec, id }: { spec: DiagramSpec; id: string }) {
  const byId = new Map(spec.nodes.map((n) => [n.id, n]));
  const labels: { x: number; y: number; text: string; color: string }[] = [];
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;

  return (
    <svg
      viewBox={`0 0 ${spec.width} ${spec.height}`}
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
      className="h-auto w-full"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <title id={titleId}>{spec.title}</title>
      <desc id={descId}>{spec.description}</desc>
      <defs>
        {(Object.keys(edgeColor) as Tone[]).map((t) => (
          <marker
            key={t}
            id={`${id}-arrow-${t}`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" fill={edgeColor[t]} />
          </marker>
        ))}
      </defs>

      {spec.zones?.map((z, i) => {
        const c = zoneTone[z.tone ?? "neutral"];
        return (
          <g key={`z${i}`}>
            <rect
              x={z.x}
              y={z.y}
              width={z.w}
              height={z.h}
              rx={14}
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth={1.25}
              strokeDasharray={z.dashed ? "6 5" : undefined}
            />
            <text x={z.x + 14} y={z.y + 20} fontSize={11} fontWeight={600} fill={c.text} style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.04em" }}>
              {z.label.toUpperCase()}
            </text>
          </g>
        );
      })}

      {spec.edges.map((e, i) => {
        const a = byId.get(e.from);
        const b = byId.get(e.to);
        if (!a || !b) return null;
        const tone = e.tone ?? "neutral";
        const color = edgeColor[tone];
        const dash = e.style === "dashed" ? "6 5" : undefined;
        const marker = e.arrow ? `url(#${id}-arrow-${tone})` : undefined;

        if (e.arc) {
          const sa = size(a);
          const sb = size(b);
          const p1 = { x: a.x, y: a.y - sa.h / 2 };
          const p2 = { x: b.x, y: b.y - sb.h / 2 };
          const cx = (p1.x + p2.x) / 2;
          const cy = Math.min(p1.y, p2.y) - e.arc;
          const lx = cx;
          const ly = (p1.y + 2 * cy + p2.y) / 4; // bezier midpoint
          return (
            <g key={`e${i}`}>
              <path d={`M${p1.x},${p1.y} Q${cx},${cy} ${p2.x},${p2.y}`} fill="none" stroke={color} strokeWidth={2} strokeDasharray={dash} markerEnd={marker} />
              {e.label && (labels.push({ x: lx, y: ly, text: e.label, color }), null)}
            </g>
          );
        }

        const p1 = exitPoint(a, b);
        const p2 = exitPoint(b, a);
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;

        if (e.style === "bundle") {
          const len = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
          const ox = (-(p2.y - p1.y) / len) * 3.5;
          const oy = ((p2.x - p1.x) / len) * 3.5;
          return (
            <g key={`e${i}`}>
              <line x1={p1.x + ox} y1={p1.y + oy} x2={p2.x + ox} y2={p2.y + oy} stroke={color} strokeWidth={2} />
              <line x1={p1.x - ox} y1={p1.y - oy} x2={p2.x - ox} y2={p2.y - oy} stroke={color} strokeWidth={2} />
              {e.label && (labels.push({ x: mx, y: my, text: e.label, color }), null)}
            </g>
          );
        }

        return (
          <g key={`e${i}`}>
            <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={color} strokeWidth={1.75} strokeDasharray={dash} markerEnd={marker} />
            {e.label && (labels.push({ x: mx, y: my, text: e.label, color }), null)}
          </g>
        );
      })}

      {spec.nodes.map((n) => {
        const { w, h } = size(n);
        const c = toneFill[n.tone ?? "neutral"];
        const Icon = ICONS[n.icon];
        const x0 = n.x - w / 2;
        const y0 = n.y - h / 2;
        const compact = h < 46;
        return (
          <g key={n.id}>
            <rect
              x={x0}
              y={y0}
              width={w}
              height={h}
              rx={10}
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth={1.5}
              strokeDasharray={n.tone === "planned" ? "5 4" : undefined}
            />
            <Icon x={x0 + 10} y={n.y - (compact ? 8 : 10)} width={compact ? 16 : 20} height={compact ? 16 : 20} color={c.icon} strokeWidth={1.75} aria-hidden />
            <text x={x0 + (compact ? 32 : 38)} y={n.sub ? n.y - 3 : n.y + 4} fontSize={compact ? 11 : 12.5} fontWeight={600} fill={c.text}>
              {n.label}
            </text>
            {n.sub && (
              <text x={x0 + (compact ? 32 : 38)} y={n.y + 13} fontSize={10} fill="#64748b" style={{ fontFamily: "var(--font-sans)" }}>
                {n.sub}
              </text>
            )}
          </g>
        );
      })}

      {labels.map((l, i) => (
        <EdgeLabel key={`l${i}`} {...l} />
      ))}
    </svg>
  );
}

function EdgeLabel({ x, y, text, color }: { x: number; y: number; text: string; color: string }) {
  const w = text.length * 6.1 + 14;
  return (
    <g>
      <rect x={x - w / 2} y={y - 10} width={w} height={20} rx={10} fill="#ffffff" stroke={color} strokeOpacity={0.45} />
      <text x={x} y={y + 3.5} fontSize={10} textAnchor="middle" fill="#334155" style={{ fontFamily: "var(--font-sans)" }}>
        {text}
      </text>
    </g>
  );
}
