import {
  Activity, Archive, Bell, Boxes, BrainCircuit, BrickWall, Bug, Cable, Camera, ChartLine, Cloud, Container,
  Cpu, Database, Eye, FileText, Fingerprint, GitBranch, Gauge, Globe, HardDrive, Hospital, KeyRound, Layers,
  Lock, Monitor, Network, Radar, Router, ScanSearch, ScrollText, Search, Server, Share2, Shield, ShieldCheck,
  Smartphone, SquareFunction, Target, Terminal, Timer, Users, Video, Waypoints, Wifi, Workflow, Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ArtIcon, ArtSpec } from "@/data/art-specs";

/**
 * Renders an original CONCEPTUAL VISUAL from an ArtSpec. Pure SVG, drawn in code:
 * no AI image generation, no stock art, no fake screenshots.
 */

const ICONS: Record<ArtIcon, LucideIcon> = {
  shield: Shield, shieldCheck: ShieldCheck, bug: Bug, scan: ScanSearch, radar: Radar, target: Target, terminal: Terminal,
  server: Server, network: Network, router: Router, firewall: BrickWall, lock: Lock, key: KeyRound, wifi: Wifi,
  smartphone: Smartphone, activity: Activity, eye: Eye, doc: FileText, cloud: Cloud, db: Database, bucket: Archive,
  function: SquareFunction, layers: Layers, cpu: Cpu, globe: Globe, brain: BrainCircuit, share: Share2, gauge: Gauge,
  monitor: Monitor, video: Video, camera: Camera, hospital: Hospital, users: Users, logs: ScrollText, search: Search,
  wrench: Wrench, branch: GitBranch, boxes: Boxes, drive: HardDrive, timer: Timer, bell: Bell, chart: ChartLine,
  workflow: Workflow, fingerprint: Fingerprint, waypoints: Waypoints, cable: Cable, container: Container,
};

const W = 400;
const H = 225;
const SLATE = "#b8c4d0";
const SLATE_SOFT = "#e2e8f0";

/** Small deterministic PRNG so each slug gets its own stable layout. */
function rng(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Tile({ x, y, s, icon, color, strong }: { x: number; y: number; s: number; icon?: ArtIcon; color: string; strong?: boolean }) {
  const Icon = icon ? ICONS[icon] : null;
  const r = s * 0.26;
  return (
    <g>
      {strong && <rect x={x - s / 2 - 6} y={y - s / 2 - 6} width={s + 12} height={s + 12} rx={r + 5} fill={color} opacity={0.08} />}
      <rect x={x - s / 2} y={y - s / 2 + 1.5} width={s} height={s} rx={r} fill="#0f172a" opacity={0.06} />
      <rect x={x - s / 2} y={y - s / 2} width={s} height={s} rx={r} fill="#ffffff" stroke={strong ? color : "#cbd5e1"} strokeOpacity={strong ? 0.7 : 1} strokeWidth={1.25} />
      {Icon && <Icon x={x - s * 0.27} y={y - s * 0.27} width={s * 0.54} height={s * 0.54} color={color} strokeWidth={1.6} aria-hidden />}
    </g>
  );
}

function Dot({ x, y, r = 3, color }: { x: number; y: number; r?: number; color: string }) {
  return <circle cx={x} cy={y} r={r} fill={color} />;
}

type Ctx = { c: string; c2: string; i: ArtIcon[]; rand: () => number; uid: string };

function topology({ c, c2, i, rand }: Ctx) {
  const top = { x: 200, y: 48 };
  const mid = [{ x: 122, y: 112 }, { x: 278, y: 112 }];
  const bottom = [62, 158, 242, 338].map((x) => ({ x: x + (rand() - 0.5) * 18, y: 180 }));
  return (
    <>
      {mid.map((m, k) => (
        <g key={k}>
          <line x1={top.x - 3} y1={top.y + 20} x2={m.x - 3} y2={m.y - 16} stroke={c} strokeOpacity={0.6} strokeWidth={1.4} />
          <line x1={top.x + 3} y1={top.y + 20} x2={m.x + 3} y2={m.y - 16} stroke={c} strokeOpacity={0.6} strokeWidth={1.4} />
        </g>
      ))}
      <line x1={mid[0].x + 18} y1={mid[0].y} x2={mid[1].x - 18} y2={mid[1].y} stroke={c2} strokeOpacity={0.55} strokeDasharray="5 5" strokeWidth={1.3} />
      {bottom.map((b, k) => {
        const m = mid[k < 2 ? 0 : 1];
        return <line key={k} x1={m.x} y1={m.y + 16} x2={b.x} y2={b.y - 7} stroke={SLATE} strokeWidth={1.1} />;
      })}
      {bottom.map((b, k) => (
        <g key={`b${k}`}>
          <rect x={b.x - 14} y={b.y - 8} width={28} height={16} rx={4} fill="#ffffff" stroke={SLATE} />
          <Dot x={b.x} y={b.y} r={2.2} color={k % 2 ? c2 : c} />
        </g>
      ))}
      <Tile x={top.x} y={top.y} s={40} icon={i[0]} color={c} strong />
      <Tile x={mid[0].x} y={mid[0].y} s={32} icon={i[1]} color={c2} />
      <Tile x={mid[1].x} y={mid[1].y} s={32} icon={i[2] ?? i[1]} color={c2} />
    </>
  );
}

function tunnel({ c, c2, i, uid }: Ctx) {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-tun`} x1="0" x2="1">
          <stop offset="0" stopColor={c2} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      </defs>
      {[60, 100].map((x, k) => <Dot key={k} x={x - 22} y={168 + k * 10} r={2.5} color={SLATE} />)}
      {[300, 340].map((x, k) => <Dot key={k} x={x + 22} y={168 + k * 10} r={2.5} color={SLATE} />)}
      <line x1={98} y1={150} x2={302} y2={150} stroke={SLATE} strokeWidth={1.2} />
      <circle cx={200} cy={150} r={14} fill="#ffffff" stroke={SLATE} strokeDasharray="3 3" />
      <path d="M80,114 Q200,0 320,114" fill="none" stroke={`url(#${uid}-tun)`} strokeWidth={9} strokeOpacity={0.12} />
      <path d="M80,114 Q200,0 320,114" fill="none" stroke={`url(#${uid}-tun)`} strokeWidth={1.6} strokeDasharray="7 6" />
      <Tile x={80} y={140} s={36} icon={i[1] ?? i[0]} color={c2} />
      <Tile x={320} y={140} s={36} icon={i[1] ?? i[0]} color={c2} />
      <Tile x={200} y={58} s={40} icon={i[0]} color={c} strong />
      {i[2] && <Tile x={200} y={196} s={26} icon={i[2]} color={c} />}
    </>
  );
}

function radar({ c, c2, i, rand, uid }: Ctx) {
  const cx = 252;
  const cy = 112;
  const a0 = rand() * Math.PI * 2;
  const R = 92;
  const p = (a: number, r: number) => ({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
  const e1 = p(a0, R);
  const e2 = p(a0 + 0.75, R);
  const blips = Array.from({ length: 6 }, () => p(rand() * Math.PI * 2, 30 + rand() * 58));
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-sweep`} cx={cx} cy={cy} r={R} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c} stopOpacity={0} />
          <stop offset="1" stopColor={c} stopOpacity={0.18} />
        </radialGradient>
      </defs>
      {[32, 62, 92].map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke={SLATE} strokeOpacity={0.7} />)}
      <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke={SLATE_SOFT} />
      <line x1={cx} y1={cy - R} x2={cx} y2={cy + R} stroke={SLATE_SOFT} />
      <path d={`M${cx},${cy} L${e1.x},${e1.y} A${R},${R} 0 0 1 ${e2.x},${e2.y} Z`} fill={`url(#${uid}-sweep)`} />
      {blips.map((b, k) => (
        <g key={k}>
          {k === 0 && <circle cx={b.x} cy={b.y} r={8} fill="none" stroke={c2} strokeOpacity={0.6} />}
          <Dot x={b.x} y={b.y} r={k === 0 ? 3.2 : 2.4} color={k % 2 ? c2 : c} />
        </g>
      ))}
      <line x1={96} y1={74} x2={cx - 24} y2={cy - 8} stroke={SLATE} strokeDasharray="4 4" />
      <line x1={96} y1={152} x2={cx - 24} y2={cy + 8} stroke={SLATE} strokeDasharray="4 4" />
      <Tile x={cx} y={cy} s={40} icon={i[0]} color={c} strong />
      {i[1] && <Tile x={78} y={74} s={34} icon={i[1]} color={c2} />}
      {i[2] && <Tile x={78} y={152} s={34} icon={i[2]} color={c2} />}
    </>
  );
}

const shieldPath = (cx: number, cy: number, s: number) =>
  `M${cx},${cy - s} L${cx + s * 0.82},${cy - s * 0.66} L${cx + s * 0.82},${cy + s * 0.05} C${cx + s * 0.82},${cy + s * 0.6} ${cx + s * 0.4},${cy + s * 0.95} ${cx},${cy + s * 1.12} C${cx - s * 0.4},${cy + s * 0.95} ${cx - s * 0.82},${cy + s * 0.6} ${cx - s * 0.82},${cy + s * 0.05} L${cx - s * 0.82},${cy - s * 0.66} Z`;

function shield({ c, c2, i, rand }: Ctx) {
  const t = rand() * 30 - 15;
  return (
    <>
      <ellipse cx={200} cy={115} rx={160} ry={70} fill="none" stroke={SLATE} strokeOpacity={0.6} strokeDasharray="3 6" transform={`rotate(${t / 3} 200 115)`} />
      <path d={shieldPath(200, 104, 76)} fill="none" stroke={c} strokeOpacity={0.15} strokeWidth={1.2} />
      <path d={shieldPath(200, 104, 58)} fill={c} fillOpacity={0.05} stroke={c} strokeOpacity={0.55} strokeWidth={1.5} />
      <Tile x={200} y={108} s={42} icon={i[0]} color={c} strong />
      {i[1] && <Tile x={62} y={98 + t} s={34} icon={i[1]} color={c2} />}
      {i[2] && <Tile x={338} y={132 - t} s={34} icon={i[2]} color={c2} />}
      <Dot x={112} y={168} r={2.2} color={c2} />
      <Dot x={292} y={62} r={2.2} color={c} />
    </>
  );
}

function pipeline({ c, c2, i, rand }: Ctx) {
  const xs = [58, 152, 248, 342];
  const hi = 1 + Math.floor(rand() * 2);
  const icons: (ArtIcon | undefined)[] = [i[1], undefined, undefined, i[2]];
  icons[hi] = i[0];
  return (
    <>
      <line x1={30} y1={178} x2={370} y2={178} stroke={SLATE_SOFT} strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: 7 }, (_, k) => (
        <Dot key={k} x={40 + rand() * 320} y={178} r={2.2} color={k % 2 ? c : c2} />
      ))}
      {xs.slice(0, -1).map((x, k) => (
        <g key={k}>
          <line x1={x + 32} y1={104} x2={xs[k + 1] - 38} y2={104} stroke={k + 1 === hi || k === hi ? c : SLATE} strokeWidth={1.4} />
          <path d={`M${xs[k + 1] - 38},100 l6,4 l-6,4`} fill="none" stroke={k + 1 === hi || k === hi ? c : SLATE} strokeWidth={1.4} />
        </g>
      ))}
      {xs.map((x, k) =>
        icons[k] ? (
          <Tile key={k} x={x} y={104} s={k === hi ? 46 : 36} icon={icons[k]} color={k === hi ? c : c2} strong={k === hi} />
        ) : (
          <g key={k}>
            <rect x={x - 22} y={86} width={44} height={36} rx={8} fill="#ffffff" stroke={SLATE} />
            {[0, 1, 2].map((r) => (
              <rect key={r} x={x - 13} y={95 + r * 7} width={10 + ((k * 7 + r * 5) % 16)} height={3} rx={1.5} fill={r === 0 ? c2 : SLATE} opacity={r === 0 ? 0.7 : 1} />
            ))}
          </g>
        ),
      )}
    </>
  );
}

function stack({ c, c2, i }: Ctx) {
  const slabs = [0, 1, 2];
  return (
    <>
      {slabs.map((k) => {
        const x = 108 + k * 14;
        const y = 150 - k * 40;
        const top = k === 2;
        return (
          <g key={k}>
            <rect x={x} y={y} width={170} height={36} rx={8} fill="#ffffff" stroke={top ? c : SLATE} strokeOpacity={top ? 0.7 : 1} />
            <Dot x={x + 152} y={y + 18} r={2.6} color={top ? c : k ? c2 : SLATE} />
            <rect x={x + 14} y={y + 15} width={60 - k * 8} height={5} rx={2.5} fill={SLATE} />
          </g>
        );
      })}
      <line x1={306} y1={70} x2={336} y2={70} stroke={SLATE} />
      <line x1={278} y1={168} x2={336} y2={168} stroke={SLATE} />
      <Tile x={204} y={88} s={34} icon={i[0]} color={c} strong />
      {i[1] && <Tile x={352} y={70} s={32} icon={i[1]} color={c2} />}
      {i[2] && <Tile x={352} y={168} s={32} icon={i[2]} color={c2} />}
    </>
  );
}

function wave({ c, c2, i, rand }: Ctx) {
  const lines = [
    { y: 78, a: 16, f: 2 + rand() * 2, ph: rand() * 6, col: c, w: 1.7 },
    { y: 118, a: 12, f: 3 + rand() * 2, ph: rand() * 6, col: c2, w: 1.4 },
    { y: 158, a: 9, f: 4 + rand() * 3, ph: rand() * 6, col: SLATE, w: 1.2 },
  ];
  return (
    <>
      {[70, 130, 190, 250].map((x) => <line key={x} x1={x} y1={42} x2={x} y2={190} stroke={SLATE_SOFT} strokeDasharray="2 5" />)}
      {lines.map((l, k) => {
        const pts = Array.from({ length: 61 }, (_, n) => {
          const x = 24 + (n / 60) * 266;
          return `${x.toFixed(1)},${(l.y + Math.sin((n / 60) * Math.PI * l.f + l.ph) * l.a).toFixed(1)}`;
        });
        const peak = Math.floor(rand() * 50) + 5;
        const [px, py] = pts[peak].split(",").map(Number);
        return (
          <g key={k}>
            <polyline points={pts.join(" ")} fill="none" stroke={l.col} strokeWidth={l.w} strokeOpacity={k === 2 ? 1 : 0.85} />
            {k < 2 && <circle cx={px} cy={py} r={4} fill="#ffffff" stroke={l.col} strokeWidth={1.5} />}
          </g>
        );
      })}
      <line x1={296} y1={78} x2={318} y2={78} stroke={SLATE} />
      <line x1={296} y1={150} x2={318} y2={150} stroke={SLATE} />
      <Tile x={344} y={78} s={42} icon={i[0]} color={c} strong />
      {i[1] && <Tile x={344} y={150} s={34} icon={i[1]} color={c2} />}
      {i[2] && <Tile x={344} y={196} s={22} icon={i[2]} color={c2} />}
    </>
  );
}

function graph({ c, c2, i, rand }: Ctx) {
  const center = { x: 200, y: 112 };
  const nodes = Array.from({ length: 10 }, (_, k) => {
    const a = (k / 10) * Math.PI * 2 + rand() * 0.4;
    const r = 62 + rand() * 46;
    return { x: center.x + Math.cos(a) * r * 1.55, y: center.y + Math.sin(a) * r * 0.78 };
  });
  const edges: [number, number][] = [];
  nodes.forEach((_, k) => {
    edges.push([k, (k + 1) % nodes.length]);
    if (rand() > 0.45) edges.push([k, (k + 3) % nodes.length]);
  });
  return (
    <>
      {nodes.map((n, k) => k % 3 === 0 && <line key={`c${k}`} x1={center.x} y1={center.y} x2={n.x} y2={n.y} stroke={c} strokeOpacity={0.35} />)}
      {edges.map(([a, b], k) => (
        <line key={k} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke={SLATE} strokeOpacity={0.9} />
      ))}
      {nodes.map((n, k) =>
        k === 2 && i[1] ? (
          <Tile key={k} x={n.x} y={n.y} s={30} icon={i[1]} color={c2} />
        ) : k === 7 && i[2] ? (
          <Tile key={k} x={n.x} y={n.y} s={30} icon={i[2]} color={c2} />
        ) : (
          <g key={k}>
            <circle cx={n.x} cy={n.y} r={6} fill="#ffffff" stroke={k % 2 ? c2 : SLATE} />
            <Dot x={n.x} y={n.y} r={2} color={k % 2 ? c2 : c} />
          </g>
        ),
      )}
      <Tile x={center.x} y={center.y} s={44} icon={i[0]} color={c} strong />
    </>
  );
}

const cloudPath =
  "M105,170 C70,170 52,146 58,120 C64,96 88,86 108,90 C114,58 146,40 180,46 C204,30 246,30 266,58 C298,52 330,72 334,102 C362,108 366,170 320,170 Z";

function cloud({ c, c2, i }: Ctx) {
  return (
    <>
      <path d={cloudPath} fill={c} fillOpacity={0.035} stroke={c} strokeOpacity={0.4} strokeWidth={1.4} />
      <rect x={160} y={92} width={150} height={66} rx={10} fill="none" stroke={c2} strokeOpacity={0.5} strokeDasharray="5 5" />
      <line x1={46} y1={196} x2={150} y2={130} stroke={SLATE} />
      <path d="M150,130 l-8,1 l4,6" fill="none" stroke={SLATE} />
      <Tile x={210} y={125} s={40} icon={i[0]} color={c} strong />
      {i[1] && <Tile x={40} y={196} s={30} icon={i[1]} color={c2} />}
      {i[2] && <Tile x={274} y={125} s={30} icon={i[2]} color={c2} />}
    </>
  );
}

function segments({ c, c2, i }: Ctx) {
  const boxes = Array.from({ length: 8 }, (_, k) => ({ x: 52 + (k % 4) * 99, y: k < 4 ? 140 : 180 }));
  return (
    <>
      <line x1={200} y1={78} x2={200} y2={118} stroke={c} strokeOpacity={0.6} />
      <line x1={52} y1={118} x2={349} y2={118} stroke={c} strokeOpacity={0.45} />
      {boxes.map((b, k) => (
        <g key={k}>
          {k < 4 && <line x1={b.x} y1={118} x2={b.x} y2={128} stroke={c} strokeOpacity={0.45} />}
          <rect x={b.x - 40} y={b.y - 12} width={80} height={24} rx={6} fill="#ffffff" stroke={k === 7 ? "#d97706" : SLATE} strokeDasharray={k === 7 ? "4 3" : undefined} />
          <Dot x={b.x - 28} y={b.y} r={2.4} color={k === 7 ? "#f59e0b" : k % 2 ? c2 : c} />
          <rect x={b.x - 20} y={b.y - 2} width={34 + ((k * 9) % 14)} height={4} rx={2} fill={SLATE} />
        </g>
      ))}
      <line x1={88} y1={52} x2={176} y2={52} stroke={SLATE} />
      <line x1={224} y1={52} x2={312} y2={52} stroke={SLATE} />
      <Tile x={200} y={52} s={42} icon={i[0]} color={c} strong />
      {i[1] && <Tile x={70} y={52} s={32} icon={i[1]} color={c2} />}
      {i[2] && <Tile x={330} y={52} s={32} icon={i[2]} color={c2} />}
    </>
  );
}

function firewall({ c, c2, i }: Ctx) {
  return (
    <>
      <rect x={24} y={46} width={140} height={140} rx={12} fill={c} fillOpacity={0.03} stroke={c} strokeOpacity={0.35} strokeDasharray="5 5" />
      <rect x={236} y={46} width={140} height={140} rx={12} fill="#f59e0b" fillOpacity={0.02} stroke="#d97706" strokeOpacity={0.5} strokeDasharray="5 5" />
      {Array.from({ length: 6 }, (_, r) => (
        <g key={r}>
          <rect x={186} y={44 + r * 24} width={28} height={20} rx={3} fill="#ffffff" stroke={SLATE} />
        </g>
      ))}
      <line x1={110} y1={116} x2={176} y2={116} stroke={c} strokeWidth={1.5} />
      <line x1={224} y1={116} x2={290} y2={116} stroke={c2} strokeWidth={1.5} strokeDasharray="5 4" />
      <path d="M282,111 l8,5 l-8,5" fill="none" stroke={c2} strokeWidth={1.5} />
      <Tile x={200} y={116} s={44} icon={i[0]} color={c} strong />
      {i[1] && <Tile x={84} y={116} s={34} icon={i[1]} color={c} />}
      {i[2] && <Tile x={316} y={116} s={34} icon={i[2]} color={c2} />}
    </>
  );
}

function replicate({ c, c2, i, uid }: Ctx) {
  return (
    <>
      <defs>
        <marker id={`${uid}-arr`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={c} />
        </marker>
      </defs>
      <rect x={30} y={90} width={140} height={110} rx={12} fill="none" stroke={c2} strokeOpacity={0.4} strokeDasharray="5 5" />
      <rect x={230} y={90} width={140} height={110} rx={12} fill="none" stroke={c} strokeOpacity={0.4} strokeDasharray="5 5" />
      <rect x={44} y={176} width={40} height={4} rx={2} fill={SLATE} />
      <rect x={244} y={176} width={40} height={4} rx={2} fill={SLATE} />
      <path d="M128,128 Q200,92 268,128" fill="none" stroke={c} strokeWidth={1.6} markerEnd={`url(#${uid}-arr)`} />
      <line x1={200} y1={70} x2={200} y2={104} stroke="#d97706" strokeDasharray="3 3" />
      <Tile x={100} y={140} s={42} icon={i[0]} color={c2} />
      <Tile x={300} y={140} s={42} icon={i[0]} color={c} strong />
      {i[2] && <Tile x={200} y={50} s={32} icon={i[2]} color="#f59e0b" />}
      {i[1] && <Tile x={354} y={52} s={26} icon={i[1]} color={c2} />}
    </>
  );
}

const MOTIFS = { topology, tunnel, radar, shield, pipeline, stack, wave, graph, cloud, segments, firewall, replicate };

export function ArtCanvas({
  spec,
  seed,
  color,
  color2,
  className,
  decorative = false,
}: {
  spec: ArtSpec;
  seed: string;
  color: string;
  color2: string;
  className?: string;
  /** When true the image is hidden from assistive tech (e.g. a card whose title already describes it). */
  decorative?: boolean;
}) {
  const uid = `art-${seed.replace(/[^a-z0-9]/gi, "")}`;
  const ctx: Ctx = { c: color, c2: color2, i: spec.icons, rand: rng(seed), uid };
  const Motif = MOTIFS[spec.motif];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      style={{ background: "#f8fafc" }}
      preserveAspectRatio="xMidYMid meet"
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": spec.alt })}
    >
      <defs>
        <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.42" r="0.7">
          <stop offset="0" stopColor={color} stopOpacity={0.08} />
          <stop offset="0.6" stopColor={color} stopOpacity={0.015} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
        <pattern id={`${uid}-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.9" fill="#64748b" fillOpacity={0.16} />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#${uid}-glow)`} />
      <Motif {...ctx} />
    </svg>
  );
}
