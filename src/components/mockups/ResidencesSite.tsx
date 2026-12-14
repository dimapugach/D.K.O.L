import type { CSSProperties, ReactNode } from "react";
import { themes } from "./concepts";

/**
 * "Residences" — an editorial real-estate concept with full-colour scenes.
 * Everything is drawn in SVG (no photos); the brand is intentionally unnamed.
 */

type Device = "desktop" | "mobile";

/* ---------- drawing helpers ---------- */

function Tower({
  x,
  y,
  w,
  floors,
  fh,
  glass,
  slab,
  frame,
  lit = "#cfcfca",
  seed = 1,
}: {
  x: number;
  y: number;
  w: number;
  floors: number;
  fh: number;
  glass: string;
  slab: string;
  frame: string;
  lit?: string;
  seed?: number;
}) {
  const cols = Math.max(3, Math.round(w / 70));
  const cw = w / cols;
  const rows = [];
  for (let f = 0; f < floors; f++) {
    const gy = y + f * fh;
    rows.push(
      <g key={f}>
        <rect x={x} y={gy} width={w} height={fh - 9} fill={glass} />
        {Array.from({ length: cols }, (_, k) =>
          (f * 7 + k * 3 + seed) % 5 === 0 ? (
            <rect key={k} x={x + k * cw + 3} y={gy + 4} width={cw - 6} height={fh - 17} fill={lit} opacity="0.85" />
          ) : null,
        )}
        {Array.from({ length: cols - 1 }, (_, k) => (
          <rect key={`m${k}`} x={x + (k + 1) * cw - 1.5} y={gy} width="3" height={fh - 9} fill={frame} />
        ))}
        <rect x={x - 14} y={gy + fh - 25} width={w + 28} height="16" fill="#ffffff" opacity="0.1" />
        <rect x={x - 14} y={gy + fh - 25} width={w + 28} height="1.5" fill={slab} opacity="0.7" />
        <rect x={x - 14} y={gy + fh - 9} width={w + 28} height="9" fill={slab} />
      </g>,
    );
  }
  return (
    <g>
      <rect x={x - 14} y={y - 16} width={w + 28} height="16" fill={slab} />
      {rows}
    </g>
  );
}

function Palm({ x, ground, h, color, leaf }: { x: number; ground: number; h: number; color: string; leaf?: string }) {
  const tx = x + h * 0.12;
  const ty = ground - h;
  const fronds = [
    [-70, 26],
    [-52, 44],
    [-24, 52],
    [26, 50],
    [56, 40],
    [74, 22],
    [-8, -18],
    [40, -12],
  ];
  return (
    <g stroke={color} fill="none" strokeLinecap="round">
      <path d={`M${x} ${ground} Q${x + h * 0.2} ${ground - h * 0.5} ${tx} ${ty}`} strokeWidth={h * 0.045} />
      {fronds.map(([dx, dy], i) => (
        <path key={i} d={`M${tx} ${ty} q${dx * 0.5} ${-22} ${dx} ${dy}`} strokeWidth={h * 0.03} stroke={leaf ?? color} />
      ))}
    </g>
  );
}

/** Dusk, dark hero image. */
function HeroScene({ u }: { u: string }) {
  return (
    <svg viewBox="0 0 1600 760" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f3f73" />
          <stop offset="0.55" stopColor="#c9798a" />
          <stop offset="1" stopColor="#f6b87a" />
        </linearGradient>
        <linearGradient id={`${u}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2c4e78" />
          <stop offset="0.55" stopColor="#1d3350" />
          <stop offset="1" stopColor="#b9765e" />
        </linearGradient>
        <linearGradient id={`${u}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1430" stopOpacity="0.45" />
          <stop offset="0.45" stopColor="#000" stopOpacity="0.02" />
          <stop offset="1" stopColor="#0b0f14" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <rect width="1600" height="760" fill={`url(#${u}-sky)`} />
      {/* distant towers */}
      <rect x="60" y="330" width="120" height="380" fill="#8f6f86" />
      <rect x="1400" y="300" width="150" height="410" fill="#86688a" />
      <rect x="1290" y="380" width="90" height="330" fill="#a17a8a" />
      {/* side wing */}
      <Tower x={260} y={360} w={300} floors={6} fh={58} glass="#2a4466" slab="#efe2cc" frame="#3d5675" seed={2} lit="#ffcf86" />
      {/* main building */}
      <Tower x={600} y={130} w={560} floors={10} fh={58} glass={`url(#${u}-glass)`} slab="#f6ecdc" frame="#3a5578" seed={4} lit="#ffd08a" />
      <Tower x={1180} y={420} w={200} floors={5} fh={58} glass="#28405e" slab="#ecdfca" frame="#3d5675" seed={1} lit="#ffcf86" />
      {/* ground + hedges */}
      <rect y="700" width="1600" height="60" fill="#1f2b1c" />
      {[120, 330, 520, 760, 980, 1210, 1450].map((cx, i) => (
        <ellipse key={cx} cx={cx} cy="704" rx={90 + (i % 3) * 20} ry="26" fill="#2f5a2c" />
      ))}
      <Palm x={210} ground={710} h={360} color="#4a3524" leaf="#2f6b34" />
      <Palm x={1290} ground={712} h={320} color="#4a3524" leaf="#2f6b34" />
      <Palm x={1460} ground={712} h={400} color="#3d2b1d" leaf="#275c2c" />
      <rect width="1600" height="760" fill={`url(#${u}-shade)`} />
    </svg>
  );
}

/** Daylight building photos for the project cards. */
function ProjectScene({ i, u }: { i: number; u: string }) {
  const id = `${u}-p${i}`;
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={i === 1 ? "#4f93d6" : "#6aa9e6"} />
          <stop offset="1" stopColor="#dff0ff" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5c93bd" />
          <stop offset="1" stopColor="#2e5b82" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-sky)`} />
      {i % 3 === 0 && (
        <>
          <Tower x={70} y={70} w={250} floors={7} fh={30} glass={`url(#${id}-glass)`} slab="#fbf8f2" frame="#7d9ab3" seed={3} lit="#bfe3ff" />
          <rect y="272" width="400" height="28" fill="#79a957" />
          <Palm x={40} ground={282} h={170} color="#7a5a3c" leaf="#3d8a3e" />
          <Palm x={350} ground={284} h={140} color="#7a5a3c" leaf="#4a9645" />
        </>
      )}
      {i % 3 === 1 && (
        <>
          <Tower x={40} y={110} w={150} floors={5} fh={30} glass={`url(#${id}-glass)`} slab="#f7efe2" frame="#7d9ab3" seed={1} lit="#bfe3ff" />
          <Tower x={220} y={50} w={150} floors={7} fh={30} glass={`url(#${id}-glass)`} slab="#f7efe2" frame="#7d9ab3" seed={2} lit="#bfe3ff" />
          <rect y="262" width="400" height="38" fill="#3fb0d8" />
          <rect y="262" width="400" height="6" fill="#efe3cf" />
          <path d="M0 280 h400 M0 290 h400" stroke="#9fe0f3" strokeWidth="2" />
        </>
      )}
      {i % 3 === 2 && (
        <>
          <Tower x={110} y={40} w={180} floors={8} fh={30} glass={`url(#${id}-glass)`} slab="#ffffff" frame="#7d9ab3" seed={4} lit="#bfe3ff" />
          <rect y="278" width="400" height="22" fill="#d9c7a3" />
          <ellipse cx="70" cy="280" rx="60" ry="16" fill="#4f8f3f" />
          <ellipse cx="335" cy="282" rx="70" ry="18" fill="#5a9a46" />
          <Palm x={360} ground={286} h={190} color="#7a5a3c" leaf="#3d8a3e" />
        </>
      )}
    </svg>
  );
}

/** Calm, light interior. */
function InteriorScene({ u, v = 0 }: { u: string; v?: number }) {
  const id = `${u}-in${v}`;
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-light`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe2f7" />
          <stop offset="1" stopColor="#fff5e4" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="#f1e6d6" />
      <rect x={v ? 30 : 230} y="30" width="150" height="190" fill={`url(#${id}-light)`} />
      <path d={v ? "M105 30 v190 M30 125 h150" : "M305 30 v190 M230 125 h150"} stroke="#e4d6c1" strokeWidth="4" />
      <path d={v ? "M180 220 L300 300 H120Z" : "M230 220 L110 300 H280Z"} fill="#fff2d6" opacity="0.45" />
      <rect y="220" width="400" height="80" fill="#c99d6e" />
      {/* sofa */}
      <rect x={v ? 200 : 40} y="176" width="170" height="52" rx="14" fill="#6f8f7a" />
      <rect x={v ? 192 : 32} y="196" width="186" height="40" rx="14" fill="#7fa08a" />
      <rect x={v ? 214 : 54} y="160" width="60" height="30" rx="10" fill="#d9825a" />
      {/* table + vase */}
      <rect x={v ? 120 : 210} y="246" width="90" height="12" rx="6" fill="#7a5638" />
      <rect x={v ? 160 : 250} y="226" width="12" height="22" rx="5" fill="#f4f3f0" />
      <path d={v ? "M166 226 q-12 -30 -4 -50 M166 226 q10 -26 18 -40" : "M256 226 q-12 -30 -4 -50 M256 226 q10 -26 18 -40"} stroke="#3f7d3f" strokeWidth="2.5" fill="none" />
      {/* lamp */}
      <path d={v ? "M60 220 v-110" : "M350 220 v-110"} stroke="#55534f" strokeWidth="3" />
      <ellipse cx={v ? 60 : 350} cy="104" rx="20" ry="12" fill="#f3d9a6" />
    </svg>
  );
}

/* ---------- page ---------- */

function Pill({ children, solid = false, onDark = false }: { children: ReactNode; solid?: boolean; onDark?: boolean }) {
  const style: CSSProperties = solid
    ? onDark
      ? { background: "#fff", color: "#111" }
      : { background: "#111", color: "#fff" }
    : onDark
      ? { border: "1px solid rgba(255,255,255,.55)", color: "#fff" }
      : { border: "1px solid var(--line)", color: "var(--fg)" };
  return (
    <span className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold" style={style}>
      {children}
    </span>
  );
}

function Mark({ color }: { color: string }) {
  return (
    <span aria-hidden="true" className="inline-grid h-8 w-8 place-items-center rounded-md" style={{ border: `2px solid ${color}` }}>
      <span className="block h-3 w-3" style={{ background: color }} />
    </span>
  );
}

const projects = [
  { title: "Coastline Towers", text: "2–3 bd residences · Pool" },
  { title: "Garden Court", text: "Townhomes · Courtyard" },
  { title: "Palm Terrace", text: "1–4 bd · Rooftop terrace" },
];

export function ResidencesSite({ device = "desktop", uid, compact = false }: { device?: Device; uid?: string; compact?: boolean }) {
  const t = themes.residences;
  const m = device === "mobile";
  const u = uid ?? `res-${device}`;
  const style = {
    "--bg": t.bg,
    "--fg": t.fg,
    "--muted": t.muted,
    "--line": t.line,
    "--card": t.card,
  } as CSSProperties;
  const giant = { fontSize: `calc(var(--spacing) * ${m ? 20 : 46})`, lineHeight: 0.9, letterSpacing: "-0.05em" } as CSSProperties;

  return (
    <div className="mock min-h-full" data-device={device} style={style} dir="ltr" lang="en">
      {/* hero: full-bleed photo with nav on top */}
      <div className={`relative overflow-hidden ${m ? "aspect-[390/600]" : "aspect-[1280/700]"}`}>
        <div className="absolute inset-0">
          <HeroScene u={u} />
        </div>
        <div className={`relative flex items-center justify-between ${m ? "px-5 py-4" : "px-14 py-6"}`}>
          <Mark color="#fff" />
          {m ? (
            <span className="flex flex-col gap-1.5" aria-hidden="true">
              <i className="block h-0.5 w-6 bg-white" />
              <i className="block h-0.5 w-6 bg-white" />
              <i className="block h-0.5 w-4 bg-white" />
            </span>
          ) : (
            <>
              <div className="flex gap-2 rounded-full p-1 text-sm text-white" style={{ background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.25)" }}>
                {["Home", "Projects", "Residences", "About"].map((n, i) => (
                  <span key={n} className="rounded-full px-4 py-1.5" style={i === 0 ? { background: "#fff", color: "#111" } : undefined}>
                    {n}
                  </span>
                ))}
              </div>
              <Pill solid onDark>
                Book a viewing
              </Pill>
            </>
          )}
        </div>
        <div className={`absolute inset-x-0 ${m ? "top-[18%] px-5" : "top-[16%] px-14"} text-white`}>
          <p className="font-extrabold" style={giant}>
            {m ? (
              <>
                Live
                <br />
                in light.
              </>
            ) : (
              "Live in light."
            )}
          </p>
        </div>
        <div className={`absolute inset-x-0 bottom-0 flex ${m ? "flex-col gap-4 px-5 pb-6" : "items-end justify-between px-14 pb-10"} text-white`}>
          <div>
            <p className={`${m ? "text-2xl" : "text-4xl"} font-semibold tracking-tight`}>Coastline Residences</p>
            <p className="mt-1 text-sm" style={{ color: "rgba(255,255,255,.75)" }}>
              2 & 3 bedroom homes by the water
            </p>
          </div>
          <div className="flex gap-3">
            <Pill solid onDark>
              Explore homes
            </Pill>
            <Pill onDark>Floor plans</Pill>
          </div>
        </div>
      </div>

      {/* editorial statement */}
      <div className={m ? "px-5 py-10" : "grid grid-cols-[1fr_2.2fr] gap-14 px-14 py-20"}>
        <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: "var(--muted)" }}>
          About us
        </p>
        <p className={`${m ? "mt-4 text-2xl" : "text-4xl"} font-semibold leading-[1.2] tracking-tight`}>
          We design and build homes that age beautifully.{" "}
          <span style={{ color: "#a3a29d" }}>Inspired by families who wanted more space, more light and more calm.</span>
        </p>
      </div>

      {/* projects */}
      <div className={m ? "px-5 pb-10" : "px-14 pb-20"}>
        <div className={`mb-6 flex ${m ? "flex-col gap-4" : "items-end justify-between"}`}>
          <p className={`${m ? "text-3xl" : "text-5xl"} font-semibold leading-[1.05] tracking-tight`}>
            Our projects.{" "}
            <span style={{ color: "#a3a29d" }}>Communities across the coast.</span>
          </p>
          <div className="flex gap-2 text-sm">
            {["All", "Selling", "Completed"].map((f, i) => (
              <Pill key={f} solid={i === 0}>
                {f}
              </Pill>
            ))}
          </div>
        </div>
        <div className={m ? "flex flex-col gap-5" : "grid grid-cols-3 gap-6"}>
          {projects.map((p, i) => (
            <div key={p.title}>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <ProjectScene i={i} u={u} />
              </div>
              <div className="mt-4 flex items-start justify-between">
                <div>
                  <p className="text-lg font-semibold">{p.title}</p>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    {p.text}
                  </p>
                </div>
                <span className="text-lg" aria-hidden="true">
                  ↗
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {!compact && (
        <>
          {/* interiors */}
          <div className={m ? "px-5 py-10" : "grid grid-cols-2 items-center gap-14 px-14 py-20"} style={{ background: "var(--card)" }}>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <InteriorScene u={u} />
            </div>
            <div className={m ? "mt-6" : ""}>
              <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: "var(--muted)" }}>
                Interiors
              </p>
              <p className={`${m ? "mt-3 text-3xl" : "mt-4 text-5xl"} font-semibold leading-[1.05] tracking-tight`}>More space, more light and more calm.</p>
              <p className="mt-4 text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                Open layouts, floor-to-ceiling windows and natural materials in every residence.
              </p>
              <div className="mt-6">
                <Pill solid>See residences</Pill>
              </div>
            </div>
          </div>

          {/* gallery */}
          <div className={m ? "grid grid-cols-2 gap-3 px-5 py-10" : "grid grid-cols-4 gap-5 px-14 py-16"}>
            <div className="aspect-square overflow-hidden rounded-2xl">
              <ProjectScene i={2} u={`${u}-g`} />
            </div>
            <div className="aspect-square overflow-hidden rounded-2xl">
              <InteriorScene u={`${u}-g`} v={1} />
            </div>
            <div className="aspect-square overflow-hidden rounded-2xl">
              <ProjectScene i={1} u={`${u}-g`} />
            </div>
            <div className="aspect-square overflow-hidden rounded-2xl">
              <ProjectScene i={0} u={`${u}-g`} />
            </div>
          </div>

          {/* viewing request */}
          <div className={m ? "px-5 py-10" : "flex items-center justify-between gap-10 px-14 py-16"} style={{ background: "#111", color: "#fff" }}>
            <div>
              <p className={`${m ? "text-3xl" : "text-5xl"} font-semibold tracking-tight`}>Book a private viewing.</p>
              <p className="mt-2 text-base" style={{ color: "rgba(255,255,255,.65)" }}>
                Tell us what you are looking for and we will get back to you.
              </p>
            </div>
            <div className={m ? "mt-6 flex flex-col gap-3" : "flex w-[42%] flex-col gap-3"}>
              {["Name", "Phone"].map((f) => (
                <span key={f} className="rounded-xl px-4 py-3 text-sm" style={{ border: "1px solid rgba(255,255,255,.2)", color: "rgba(255,255,255,.6)" }}>
                  {f}
                </span>
              ))}
              <Pill solid onDark>
                Request a viewing
              </Pill>
            </div>
          </div>

          {/* footer */}
          <div className={m ? "flex items-center justify-between px-5 py-6 text-xs" : "flex items-center justify-between px-14 py-8 text-sm"} style={{ background: "#111", color: "rgba(255,255,255,.55)", borderTop: "1px solid rgba(255,255,255,.12)" }}>
            <Mark color="rgba(255,255,255,.8)" />
            <span>Design concept by D.K.O.L</span>
          </div>
        </>
      )}
    </div>
  );
}
