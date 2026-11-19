import type { ProjectVisual as Kind } from "../data/profile";

const CREAM = "rgba(239,233,221,";
const ORANGE = "#e4572e";

/** Tiny deterministic PRNG so the generated art is stable between renders. */
function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function GridLines() {
  return (
    <g stroke={`${CREAM}0.06)`} strokeWidth="1">
      {Array.from({ length: 13 }, (_, i) => <line key={`v${i}`} x1={i * 26} y1="0" x2={i * 26} y2="220" />)}
      {Array.from({ length: 9 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 26} x2="320" y2={i * 26} />)}
    </g>
  );
}

function Forecast() {
  const a = [70, 92, 80, 104, 96];
  const f = [108, 100, 120, 114, 128, 122, 138, 134];
  return (
    <g>
      {a.map((h, i) => <rect key={`a${i}`} x={24 + i * 21} y={180 - h} width="14" height={h} rx="3" fill={`${CREAM}0.22)`} />)}
      {f.map((h, i) => <rect key={`f${i}`} x={24 + (i + 5) * 21} y={180 - h} width="14" height={h} rx="3" fill={ORANGE} opacity={0.55 + i * 0.05} />)}
      <line x1="20" y1="180" x2="300" y2="180" stroke={`${CREAM}0.3)`} />
      <text x="24" y="34" fill={`${CREAM}0.55)`} fontFamily="Geist Mono, ui-monospace, monospace" fontSize="10">weeks 1 → 13</text>
    </g>
  );
}

function Scatter() {
  const r = rng(7);
  const dots = (cx: number, cy: number, n: number) =>
    Array.from({ length: n }, () => [cx + (r() - 0.5) * 90, cy + (r() - 0.5) * 70] as const);
  const v1 = dots(105, 120, 28);
  const v2 = dots(215, 95, 28);
  return (
    <g>
      <ellipse cx="105" cy="120" rx="60" ry="46" fill="none" stroke={`${CREAM}0.2)`} strokeDasharray="3 4" />
      <ellipse cx="215" cy="95" rx="60" ry="46" fill="none" stroke={ORANGE} strokeOpacity="0.6" strokeDasharray="3 4" />
      {v1.map(([x, y], i) => <circle key={`a${i}`} cx={x} cy={y} r="3.2" fill={`${CREAM}0.55)`} />)}
      {v2.map(([x, y], i) => <circle key={`b${i}`} cx={x} cy={y} r="3.2" fill={ORANGE} />)}
      <path d="M140 112 Q160 88 182 98" fill="none" stroke={`${CREAM}0.7)`} strokeWidth="1.5" markerEnd="url(#arr)" />
      <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill={`${CREAM}0.7)`} /></marker></defs>
      <text x="24" y="34" fill={`${CREAM}0.55)`} fontFamily="Geist Mono, ui-monospace, monospace" fontSize="10">cos_sim(v1, v2) = 0.82</text>
    </g>
  );
}

function Pose() {
  const j = { head: [160, 52], neck: [160, 74], lh: [112, 60], rh: [208, 60], le: [132, 70], re: [188, 70], hip: [160, 128], lk: [128, 156], rk: [192, 156], lf: [108, 188], rf: [212, 188] } as const;
  const bones: (keyof typeof j)[][] = [["neck", "hip"], ["neck", "le"], ["le", "lh"], ["neck", "re"], ["re", "rh"], ["hip", "lk"], ["lk", "lf"], ["hip", "rk"], ["rk", "rf"]];
  return (
    <g>
      <circle cx="160" cy="120" r="88" fill="none" stroke={`${CREAM}0.08)`} />
      {bones.map(([a, b], i) => <line key={i} x1={j[a][0]} y1={j[a][1]} x2={j[b][0]} y2={j[b][1]} stroke={`${CREAM}0.7)`} strokeWidth="2.5" strokeLinecap="round" />)}
      <circle cx={j.head[0]} cy={j.head[1]} r="12" fill="none" stroke={`${CREAM}0.7)`} strokeWidth="2.5" />
      {Object.entries(j).filter(([k]) => k !== "head").map(([k, [x, y]]) => <circle key={k} cx={x} cy={y} r="4.5" fill={ORANGE} />)}
      <path d="M140 150 A 30 30 0 0 1 180 150" fill="none" stroke={ORANGE} strokeWidth="1.5" strokeDasharray="2 3" />
      <text x="24" y="34" fill={`${CREAM}0.55)`} fontFamily="Geist Mono, ui-monospace, monospace" fontSize="10">pose: warrior II · 93.45%</text>
    </g>
  );
}

function Dashboard() {
  const rows = [["ios-release", "ok"], ["android-main", "ok"], ["ios-nightly", "fail"], ["android-pr-482", "run"], ["ios-beta", "ok"]];
  const color = { ok: "#2fa36b", fail: ORANGE, run: "#e8b44a" } as Record<string, string>;
  return (
    <g fontFamily="Geist Mono, ui-monospace, monospace" fontSize="10">
      <rect x="22" y="22" width="276" height="176" rx="10" fill={`${CREAM}0.05)`} stroke={`${CREAM}0.12)`} />
      <rect x="22" y="22" width="276" height="28" rx="10" fill={`${CREAM}0.07)`} />
      <circle cx="38" cy="36" r="3" fill={ORANGE} /><circle cx="49" cy="36" r="3" fill={`${CREAM}0.3)`} /><circle cx="60" cy="36" r="3" fill={`${CREAM}0.3)`} />
      <text x="76" y="40" fill={`${CREAM}0.6)`}>pipelines · live</text>
      {rows.map(([name, st], i) => (
        <g key={name} transform={`translate(0 ${64 + i * 26})`}>
          <circle cx="40" cy="0" r="4" fill={color[st]} />
          <text x="54" y="4" fill={`${CREAM}0.75)`}>{name}</text>
          <rect x="190" y="-5" width={st === "run" ? 50 : 90} height="10" rx="5" fill={color[st]} opacity="0.7" />
        </g>
      ))}
    </g>
  );
}

function Pipeline() {
  const srcs = [50, 110, 170];
  return (
    <g fontFamily="Geist Mono, ui-monospace, monospace" fontSize="9">
      {srcs.map((y, i) => (
        <g key={y}>
          <rect x="20" y={y - 14} width="74" height="28" rx="7" fill={`${CREAM}0.06)`} stroke={`${CREAM}0.2)`} />
          <text x="30" y={y + 3} fill={`${CREAM}0.7)`}>orch_{i + 1}</text>
          <path d={`M94 ${y} C 120 ${y}, 120 110, 140 110`} fill="none" stroke={`${CREAM}0.3)`} strokeDasharray="3 3" />
        </g>
      ))}
      <rect x="140" y="88" width="62" height="44" rx="9" fill={ORANGE} />
      <text x="152" y="108" fill="#fff" fontSize="10">Go</text>
      <text x="152" y="121" fill="#fff" fontSize="8">collector</text>
      <path d="M202 110 H 226" stroke={ORANGE} strokeWidth="1.5" />
      <g transform="translate(226 82)">
        <ellipse cx="38" cy="8" rx="36" ry="8" fill={`${CREAM}0.15)`} stroke={`${CREAM}0.4)`} />
        <path d="M2 8 V 48 A 36 8 0 0 0 74 48 V 8" fill={`${CREAM}0.08)`} stroke={`${CREAM}0.4)`} />
        <text x="24" y="36" fill={`${CREAM}0.8)`} fontSize="10">SQL</text>
      </g>
    </g>
  );
}

function Logs() {
  const r = rng(3);
  return (
    <g fontFamily="Geist Mono, ui-monospace, monospace" fontSize="9">
      {Array.from({ length: 10 }, (_, i) => {
        const hit = i === 6;
        const w = 80 + r() * 150;
        return (
          <g key={i} transform={`translate(0 ${30 + i * 17})`}>
            {hit && <rect x="18" y="-9" width="284" height="15" rx="4" fill={ORANGE} opacity="0.25" />}
            <text x="24" y="2" fill={hit ? ORANGE : `${CREAM}0.35)`}>{String(10 + i).padStart(2, "0")}:42</text>
            <rect x="64" y="-3" width={hit ? 190 : w} height="5" rx="2.5" fill={hit ? ORANGE : `${CREAM}0.18)`} />
          </g>
        );
      })}
      <g transform="translate(212 150)">
        <rect width="88" height="40" rx="8" fill="#f8f5ef" />
        <text x="10" y="17" fill="#151513" fontSize="9">LLM: root</text>
        <text x="10" y="30" fill={ORANGE} fontSize="9">cause found</text>
      </g>
    </g>
  );
}

function Stock() {
  const r = rng(11);
  let p = 120;
  const candles = Array.from({ length: 18 }, (_, i) => {
    const o = p;
    p = Math.max(50, Math.min(175, p + (r() - 0.42) * 26));
    const c = p;
    return { x: 30 + i * 15, o, c, hi: Math.min(o, c) - 4 - r() * 8, lo: Math.max(o, c) + 4 + r() * 8 };
  });
  return (
    <g>
      {candles.map((k, i) => {
        const up = k.c < k.o; // smaller y = higher price
        const col = up ? "#2fa36b" : ORANGE;
        return (
          <g key={i}>
            <line x1={k.x + 4} y1={k.hi} x2={k.x + 4} y2={k.lo} stroke={col} strokeWidth="1.2" />
            <rect x={k.x} y={Math.min(k.o, k.c)} width="8" height={Math.max(2, Math.abs(k.c - k.o))} rx="1.5" fill={col} />
          </g>
        );
      })}
      <polyline points={candles.map((k) => `${k.x + 4},${k.c}`).join(" ")} fill="none" stroke={`${CREAM}0.35)`} strokeWidth="1" strokeDasharray="3 3" />
      <text x="24" y="34" fill={`${CREAM}0.55)`} fontFamily="Geist Mono, ui-monospace, monospace" fontSize="10">TCS.NS · 15m</text>
      <g transform="translate(232 22)">
        <rect width="66" height="22" rx="6" fill="#2fa36b" opacity="0.9" />
        <text x="11" y="15" fill="#fff" fontFamily="Geist Mono, ui-monospace, monospace" fontSize="10">BUY ▲</text>
      </g>
    </g>
  );
}

/** fit="cover" fills the box (cropping edges); fit="contain" shows the whole drawing. */
function Guideline() {
  const mono = "Geist Mono, ui-monospace, monospace";
  return (
    <g fontFamily={mono} fontSize="9">
      {/* PDF page */}
      <g transform="translate(20 40)">
        <path d="M0 0 H54 L70 16 V130 H0 Z" fill="#f8f5ef" />
        <path d="M54 0 V16 H70" fill="none" stroke="#cfc8bb" />
        {[28, 40, 52, 64, 76, 88, 100, 112].map((y, i) => (
          <rect key={y} x="9" y={y} width={i % 3 === 2 ? 34 : 52} height="4" rx="2" fill={i === 3 ? ORANGE : "#cfc8bb"} />
        ))}
        <text x="9" y="16" fill="#151513" fontSize="8">PDF</text>
      </g>
      <path d="M98 110 H120" stroke={`${CREAM}0.5)`} strokeDasharray="3 3" markerEnd="url(#garr)" />
      {/* logic model */}
      <g transform="translate(124 52)">
        <rect width="88" height="116" rx="9" fill={`${CREAM}0.06)`} stroke={`${CREAM}0.22)`} />
        <text x="10" y="18" fill={ORANGE}>{"{ rules }"}</text>
        {["R1 refer", "R3 + dose", "R5 home", "R6 cough"].map((r, i) => (
          <g key={r} transform={`translate(10 ${34 + i * 19})`}>
            <rect width="68" height="13" rx="3" fill={`${CREAM}0.08)`} />
            <text x="5" y="9.5" fill={`${CREAM}0.75)`} fontSize="8">{r}</text>
          </g>
        ))}
      </g>
      <path d="M216 110 H236" stroke={`${CREAM}0.5)`} strokeDasharray="3 3" markerEnd="url(#garr)" />
      {/* phone form */}
      <g transform="translate(240 38)">
        <rect width="62" height="144" rx="11" fill="#151513" stroke={`${CREAM}0.35)`} />
        <rect x="8" y="16" width="46" height="8" rx="2" fill={`${CREAM}0.5)`} />
        {[34, 54, 74].map((y) => (
          <g key={y}>
            <circle cx="13" cy={y + 4} r="3.5" fill="none" stroke={`${CREAM}0.5)`} />
            <rect x="21" y={y + 1} width="30" height="6" rx="2" fill={`${CREAM}0.25)`} />
          </g>
        ))}
        <rect x="8" y="112" width="46" height="16" rx="4" fill={ORANGE} />
        <text x="16" y="123" fill="#fff" fontSize="7.5">Submit</text>
      </g>
      <defs><marker id="garr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill={`${CREAM}0.6)`} /></marker></defs>
      <text x="20" y="26" fill={`${CREAM}0.55)`}>guideline → logic → form</text>
    </g>
  );
}

export default function ProjectVisual({ kind, fit = "cover" }: { kind: Kind; fit?: "cover" | "contain" }) {
  return (
    <svg viewBox="0 0 320 220" preserveAspectRatio={fit === "cover" ? "xMidYMid slice" : "xMidYMid meet"} aria-hidden>
      <GridLines />
      {kind === "forecast" && <Forecast />}
      {kind === "scatter" && <Scatter />}
      {kind === "pose" && <Pose />}
      {kind === "dashboard" && <Dashboard />}
      {kind === "pipeline" && <Pipeline />}
      {kind === "logs" && <Logs />}
      {kind === "stock" && <Stock />}
      {kind === "guideline" && <Guideline />}
    </svg>
  );
}
