import type { CSSProperties, ReactNode } from "react";

/**
 * Construction project-management web app concept in the D.K.O.L brand colours
 * (blue → violet, cyan). All data is illustrative demo content; the product is unnamed.
 */

type Device = "desktop" | "mobile";

export const grad = "linear-gradient(135deg,#2563ff 0%,#8b5cf6 100%)";
const ink = "#0b1020";

export function Icon({ d, color = "currentColor", className = "h-5 w-5" }: { d: string; color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export const ic = {
  dash: "M3 12l9-8 9 8M5 10v10h14V10",
  proj: "M4 21V8l8-5 8 5v13M9 21v-6h6v6",
  task: "M4 5h16v16H4zM8 12l3 3 5-6",
  cal: "M4 6h16v15H4zM4 10h16M9 3v5M15 3v5",
  rep: "M6 3h9l4 4v14H6zM9 12h7M9 16h7",
  doc: "M6 3h12v18H6zM9 8h6",
  warn: "M12 3l10 18H2zM12 10v5M12 18v.01",
  team: "M8 11a3 3 0 1 0 0-.01M16 11a3 3 0 1 0 0-.01M2 20c1-4 11-4 12 0M12 20c1-4 9-4 10 0",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4",
  search: "M11 11m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0M21 21l-5-5",
};

/** Small building-site photo stand-ins (SVG). */
function SiteThumb({ i, u }: { i: number; u: string }) {
  const id = `${u}-s${i}`;
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={["#7cc4ff", "#9fd3ff", "#ffc98f", "#b9d8ff"][i % 4]} />
          <stop offset="1" stopColor="#eef5ff" />
        </linearGradient>
      </defs>
      <rect width="120" height="90" fill={`url(#${id})`} />
      {i % 4 === 0 && (
        <>
          <rect x="20" y="58" width="80" height="32" fill="#9aa3b2" />
          <rect x="20" y="54" width="80" height="6" fill="#c7cdd6" />
          {[28, 44, 60, 76, 92].map((x) => (
            <rect key={x} x={x - 2} y="40" width="4" height="16" fill="#6b7280" />
          ))}
        </>
      )}
      {i % 4 === 1 && (
        <>
          <rect x="24" y="30" width="58" height="60" fill="#c7cdd6" />
          {[0, 1, 2, 3].map((f) => (
            <rect key={f} x="22" y={34 + f * 14} width="62" height="3" fill="#8b93a1" />
          ))}
          <path d="M92 90V14M92 14h-40M92 14h14M70 14v10" stroke="#2563ff" strokeWidth="3" fill="none" />
          <rect x="66" y="24" width="8" height="6" fill="#8b5cf6" />
        </>
      )}
      {i % 4 === 2 && (
        <>
          <rect x="18" y="26" width="84" height="64" fill="#e9e3d9" />
          {[0, 1, 2].map((f) =>
            [0, 1, 2, 3].map((k) => <rect key={`${f}${k}`} x={26 + k * 19} y={34 + f * 18} width="12" height="11" fill="#7aa7d9" />),
          )}
          <rect x="54" y="72" width="12" height="18" fill="#6b5a4a" />
        </>
      )}
      {i % 4 === 3 && (
        <>
          <rect x="0" y="50" width="120" height="40" fill="#e7e2da" />
          <rect x="10" y="20" width="100" height="40" fill="#f6f4f0" />
          <rect x="18" y="28" width="30" height="24" fill="#c9d6e6" />
          <rect x="70" y="28" width="32" height="32" fill="#b9a68f" />
          <path d="M60 20v40" stroke="#d3cec6" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

const stats = [
  { n: "8", l: "Active projects", c: "#2563ff", d: ic.proj },
  { n: "42", l: "Tasks in progress", c: "#8b5cf6", d: ic.task },
  { n: "12", l: "Site reports", c: "#00b8e6", d: ic.rep },
  { n: "4", l: "Issues & snags", c: "#f43f5e", d: ic.warn },
];
const progress = [
  { n: "Riverside Apartments", p: 72 },
  { n: "Office Fit-Out", p: 45 },
  { n: "Residential Villas", p: 28 },
  { n: "Commercial Complex", p: 90 },
];
const tasks = [
  { n: "Site inspection", w: "Today", c: "#22c55e" },
  { n: "Concrete pour", w: "Today", c: "#f43f5e" },
  { n: "Electrical rough-in", w: "Tomorrow", c: "#2563ff" },
  { n: "Client walkthrough", w: "Fri", c: "#8b5cf6" },
];
const reports = [
  { n: "Foundation work", s: "Completed" },
  { n: "Structure update", s: "Completed" },
  { n: "Electrical work", s: "In progress" },
  { n: "Interior fit-out", s: "Completed" },
];

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-white p-5 ${className}`} style={{ border: "1px solid #e6eaf2", boxShadow: "0 1px 2px rgba(16,24,40,.04)" }}>
      {children}
    </div>
  );
}

function Bar({ p }: { p: number }) {
  return (
    <span className="block h-2 flex-1 overflow-hidden rounded-full" style={{ background: "#e9edf5" }}>
      <span className="block h-full rounded-full" style={{ width: `${p}%`, background: p > 80 ? "linear-gradient(90deg,#00d4ff,#2563ff)" : grad }} />
    </span>
  );
}

function Status({ s }: { s: string }) {
  const done = s === "Completed";
  return (
    <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold" style={done ? { background: "#e6f9ef", color: "#15803d" } : { background: "#efe9ff", color: "#6d28d9" }}>
      {s}
    </span>
  );
}

function Logo() {
  return (
    <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: grad }}>
      <Icon d="M4 20V9l8-5 8 5v11M9 20v-5h6v5" color="#fff" className="h-5 w-5" />
    </span>
  );
}

export function BuildAppSite({ device = "desktop", uid, compact = false }: { device?: Device; uid?: string; compact?: boolean }) {
  const m = device === "mobile";
  const u = uid ?? `build-${device}`;
  const style = { "--bg": "#f5f7fb", "--fg": ink, "--muted": "#667085" } as CSSProperties;

  if (m) {
    return (
      <div className="mock min-h-full" data-device={device} style={style} dir="ltr" lang="en">
        <div className="px-5 pb-6 pt-5" style={{ background: ink, color: "#fff" }}>
          <div className="flex items-center justify-between">
            <Logo />
            <Icon d={ic.bell} color="#fff" className="h-6 w-6" />
          </div>
          <p className="mt-6 text-2xl font-extrabold">Good morning!</p>
          <p className="text-sm" style={{ color: "rgba(255,255,255,.6)" }}>
            Here is what is happening on site today.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.l} className="rounded-2xl p-3.5" style={{ background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.1)" }}>
                <Icon d={s.d} color={s.c === "#2563ff" ? "#6ea0ff" : s.c} />
                <p className="mt-2 text-2xl font-extrabold">{s.n}</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,.6)" }}>
                  {s.l}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="px-5 py-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xl font-extrabold">Site reports</p>
            <span className="text-sm font-semibold" style={{ color: "#2563ff" }}>
              View all
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {reports.map((r, i) => (
              <div key={r.n} className="flex items-center gap-3 rounded-2xl bg-white p-3" style={{ border: "1px solid #e6eaf2" }}>
                <span className="h-14 w-16 shrink-0 overflow-hidden rounded-xl">
                  <SiteThumb i={i} u={u} />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-bold">{r.n}</span>
                  <span className="mt-1 block">
                    <Status s={r.s} />
                  </span>
                </span>
              </div>
            ))}
          </div>
          <span className="mt-5 flex items-center justify-center rounded-2xl py-3.5 text-sm font-bold text-white" style={{ background: grad }}>
            + New report
          </span>
        </div>
        {!compact && (
          <div className="px-5 pb-8">
            <p className="mb-4 text-xl font-extrabold">Project progress</p>
            <Card>
              <div className="flex flex-col gap-4">
                {progress.map((p) => (
                  <div key={p.n}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span>{p.n}</span>
                      <span className="font-bold">{p.p}%</span>
                    </div>
                    <Bar p={p.p} />
                  </div>
                ))}
              </div>
            </Card>
            <p className="mt-8 text-center text-xs" style={{ color: "var(--muted)" }}>
              Design concept by D.K.O.L
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mock min-h-full" data-device={device} style={style} dir="ltr" lang="en">
      <div className="grid min-h-full" style={{ gridTemplateColumns: "calc(var(--spacing) * 58) 1fr", minHeight: "calc(var(--spacing) * 200)" }}>
        {/* sidebar */}
        <div className="px-4 py-6" style={{ background: ink }}>
          <div className="px-2">
            <Logo />
          </div>
          <div className="mt-8 flex flex-col gap-1 text-sm" style={{ color: "rgba(255,255,255,.65)" }}>
            {[
              ["Dashboard", ic.dash],
              ["Projects", ic.proj],
              ["Tasks", ic.task],
              ["Schedule", ic.cal],
              ["Site reports", ic.rep],
              ["Documents", ic.doc],
              ["Issues & snags", ic.warn],
              ["Team", ic.team],
            ].map(([n, d], i) => (
              <span key={n} className="flex items-center gap-3 rounded-xl px-3 py-2.5" style={i === 0 ? { background: grad, color: "#fff", boxShadow: "0 6px 18px rgba(37,99,255,.35)" } : undefined}>
                <Icon d={d} className="h-4 w-4" />
                {n}
              </span>
            ))}
          </div>
        </div>

        {/* main */}
        <div>
          <div className="flex items-center justify-between bg-white px-8 py-4" style={{ borderBottom: "1px solid #e6eaf2" }}>
            <span className="flex w-[46%] items-center gap-2 rounded-xl px-4 py-2.5 text-sm" style={{ background: "#f1f4f9", color: "#98a2b3" }}>
              <Icon d={ic.search} className="h-4 w-4" />
              Search projects, tasks or files…
            </span>
            <span className="flex items-center gap-4">
              <Icon d={ic.bell} color="#475467" />
              <span className="grid h-9 w-9 place-items-center rounded-full text-xs font-bold text-white" style={{ background: grad }}>
                PM
              </span>
            </span>
          </div>

          <div className="px-8 py-7">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-extrabold tracking-tight">Good morning!</p>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  Here is what is happening on your projects today.
                </p>
              </div>
              <span className="rounded-xl px-5 py-2.5 text-sm font-bold text-white" style={{ background: grad, boxShadow: "0 6px 18px rgba(139,92,246,.35)" }}>
                + New project
              </span>
            </div>

            <div className="mt-6 grid grid-cols-4 gap-4">
              {stats.map((s) => (
                <Card key={s.l} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: `${s.c}1a` }}>
                    <Icon d={s.d} color={s.c} />
                  </span>
                  <span>
                    <span className="block text-2xl font-extrabold leading-none">{s.n}</span>
                    <span className="mt-1 block text-xs" style={{ color: "var(--muted)" }}>
                      {s.l}
                    </span>
                  </span>
                </Card>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <Card>
                <div className="mb-4 flex justify-between">
                  <p className="font-bold">Project progress</p>
                  <span className="text-sm font-semibold" style={{ color: "#2563ff" }}>
                    View all
                  </span>
                </div>
                <div className="flex flex-col gap-4">
                  {progress.map((p) => (
                    <div key={p.n} className="flex items-center gap-4 text-sm">
                      <span className="w-[42%]">{p.n}</span>
                      <Bar p={p.p} />
                      <span className="w-10 text-end font-bold">{p.p}%</span>
                    </div>
                  ))}
                </div>
              </Card>
              <Card>
                <div className="mb-4 flex justify-between">
                  <p className="font-bold">Upcoming tasks</p>
                  <span className="text-sm font-semibold" style={{ color: "#2563ff" }}>
                    View all
                  </span>
                </div>
                <div className="flex flex-col gap-3.5">
                  {tasks.map((t) => (
                    <div key={t.n} className="flex items-center gap-3 text-sm">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: t.c }} />
                      <span className="flex-1">{t.n}</span>
                      <span style={{ color: "var(--muted)" }}>{t.w}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {!compact && (
              <>
                <Card className="mt-5">
                  <p className="mb-4 font-bold">Latest site reports</p>
                  <div className="grid grid-cols-4 gap-4">
                    {reports.map((r, i) => (
                      <div key={r.n}>
                        <div className="aspect-[4/3] overflow-hidden rounded-xl">
                          <SiteThumb i={i} u={u} />
                        </div>
                        <p className="mt-2 text-sm font-bold">{r.n}</p>
                        <span className="mt-1 inline-block">
                          <Status s={r.s} />
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
                <p className="mt-8 text-center text-xs" style={{ color: "var(--muted)" }}>
                  Design concept by D.K.O.L
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
