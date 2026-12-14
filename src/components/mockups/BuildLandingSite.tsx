import type { CSSProperties } from "react";
import { BuildAppSite, Icon, grad, ic } from "./BuildAppSite";

/**
 * Landing page for a construction project-management app, in the D.K.O.L brand
 * colours. Devices on the left, headline on the right. The product is unnamed.
 */

type Device = "desktop" | "mobile";

const ink = "#0b1020";

const features: { l: string; d: string; c: string }[] = [
  { l: "Projects", d: ic.proj, c: "#2563ff" },
  { l: "Tasks", d: ic.task, c: "#10b981" },
  { l: "Scheduling", d: ic.cal, c: "#8b5cf6" },
  { l: "Team", d: ic.team, c: "#f59e0b" },
  { l: "Documents", d: ic.doc, c: "#ef4444" },
  { l: "Issues & snags", d: ic.warn, c: "#f97316" },
  { l: "Reports", d: ic.rep, c: "#00b8e6" },
  { l: "Client portal", d: "M12 12a4 4 0 1 0 0-.01M4 21c1.5-5 14.5-5 16 0", c: "#14b8a6" },
];

const benefits: { l: string; d: string }[] = [
  { l: "Increase productivity", d: ic.team },
  { l: "Keep projects on schedule", d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l3 2" },
  { l: "Reduce costs", d: "M4 7c0-2 16-2 16 0s-16 2-16 0M4 7v5c0 2 16 2 16 0V7M4 12v5c0 2 16 2 16 0v-5" },
  { l: "Deliver better results", d: "M5 20V14M10 20V10M15 20V6M20 20V3" },
];

/** Sky, crane and a building frame behind the hero. */
function SiteBackdrop({ u }: { u: string }) {
  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe2ff" />
          <stop offset="0.6" stopColor="#eef4ff" />
          <stop offset="1" stopColor="#f7f9fd" />
        </linearGradient>
        <linearGradient id={`${u}-fade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0.35" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.7" stopColor="#ffffff" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${u}-sky)`} />
      {/* building frame (left, behind devices) */}
      <g opacity="0.35" fill="#9aa6bd">
        {[0, 1, 2, 3, 4].map((f) => (
          <rect key={f} x="40" y={200 + f * 70} width="420" height="10" />
        ))}
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <rect key={`c${k}`} x={48 + k * 80} y="200" width="12" height="300" />
        ))}
      </g>
      {/* crane */}
      <g stroke="#2563ff" strokeWidth="8" fill="none" opacity="0.75">
        <path d="M190 720V90" />
        <path d="M60 90H620M190 90l-40 -50h80zM560 90v60" />
        <path d="M190 120l40 -30M190 170l40 -50M190 220l40 -50" strokeWidth="4" />
      </g>
      <rect x="548" y="150" width="24" height="22" fill="#8b5cf6" opacity="0.8" />
      {/* soft white fade toward the text side */}
      <rect width="1280" height="720" fill={`url(#${u}-fade)`} />
    </svg>
  );
}

function Laptop({ uid }: { uid: string }) {
  return (
    <div className="relative">
      <div className="rounded-t-[1.2rem] p-2" style={{ background: "#111827", boxShadow: "0 30px 60px rgba(11,16,32,.35)" }}>
        <div className="mock-frame relative w-full overflow-hidden rounded-md" style={{ aspectRatio: "16 / 10", background: "#f5f7fb" }}>
          <BuildAppSite compact uid={uid} />
        </div>
      </div>
      <div className="mx-[-6%] h-4 rounded-b-xl" style={{ background: "linear-gradient(180deg,#d6dae3,#9aa1ae)" }} />
    </div>
  );
}

function Phone({ uid }: { uid: string }) {
  return (
    <div className="rounded-[1.6rem] p-1.5" style={{ background: "#111827", boxShadow: "0 24px 50px rgba(11,16,32,.4)" }}>
      <div className="mock-frame relative w-full overflow-hidden rounded-[1.3rem]" style={{ aspectRatio: "390 / 760", background: "#f5f7fb" }}>
        <BuildAppSite compact device="mobile" uid={uid} />
      </div>
    </div>
  );
}

export function BuildLandingSite({ device = "desktop", uid, compact = false }: { device?: Device; uid?: string; compact?: boolean }) {
  const m = device === "mobile";
  const u = uid ?? `bl-${device}`;
  const style = { "--bg": "#f7f9fd", "--fg": ink, "--muted": "#5b6478" } as CSSProperties;
  const gradText: CSSProperties = { background: grad, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };

  const headline = (
    <>
      <p className={`${m ? "text-4xl" : "text-6xl"} font-black uppercase leading-[1.02] tracking-tight`}>
        Construction
        <br />
        <span style={gradText}>Project management</span>
        <br />
        Software
      </p>
      <p className={`${m ? "mt-3 text-base" : "mt-5 text-2xl"} font-semibold`} style={{ color: "var(--muted)" }}>
        Plan <span style={{ color: "#8b5cf6" }}>•</span> Track <span style={{ color: "#8b5cf6" }}>•</span> Manage <span style={{ color: "#8b5cf6" }}>•</span> Deliver
      </p>
    </>
  );

  const featureRow = (
    <div className={m ? "grid grid-cols-4 gap-x-2 gap-y-4" : "mt-8 grid grid-cols-8 gap-3"}>
      {features.map((f) => (
        <div key={f.l} className="flex flex-col items-center text-center">
          <span className={`grid ${m ? "h-11 w-11" : "h-12 w-12"} place-items-center rounded-full`} style={{ background: `${f.c}1f`, border: `1px solid ${f.c}40` }}>
            <Icon d={f.d} color={f.c} className="h-5 w-5" />
          </span>
          <span className="mt-1.5 text-xs font-semibold leading-tight">{f.l}</span>
        </div>
      ))}
    </div>
  );

  const benefitRow = (
    <div className={m ? "grid grid-cols-2 gap-4 px-5 py-7" : "grid grid-cols-4 gap-6 px-14 py-8"} style={{ background: "#ffffff", borderTop: "1px solid #e6eaf2" }}>
      {benefits.map((b) => (
        <div key={b.l} className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{ background: grad }}>
            <Icon d={b.d} color="#fff" />
          </span>
          <span className="text-sm font-bold leading-tight">{b.l}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="mock min-h-full" data-device={device} style={style} dir="ltr" lang="en">
      {/* nav */}
      <div className={`flex items-center justify-between bg-white ${m ? "px-5 py-4" : "px-14 py-5"}`} style={{ borderBottom: "1px solid #e6eaf2" }}>
        <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: grad }}>
          <Icon d="M4 20V9l8-5 8 5v11M9 20v-5h6v5" color="#fff" />
        </span>
        {m ? (
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <i className="block h-0.5 w-6" style={{ background: ink }} />
            <i className="block h-0.5 w-6" style={{ background: ink }} />
            <i className="block h-0.5 w-4" style={{ background: ink }} />
          </span>
        ) : (
          <div className="flex items-center gap-9 text-sm" style={{ color: "var(--muted)" }}>
            {["Features", "Pricing", "Customers", "Contact"].map((n) => (
              <span key={n}>{n}</span>
            ))}
            <span className="rounded-xl px-5 py-2.5 font-bold text-white" style={{ background: grad }}>
              Book a demo
            </span>
          </div>
        )}
      </div>

      {/* hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0" style={m ? { opacity: 0.35 } : undefined}>
          <SiteBackdrop u={u} />
        </div>
        {m ? (
          <div className="relative px-5 pb-8 pt-7">
            {headline}
            <div className="relative mt-7 pe-[22%]">
              <Laptop uid={`${u}-lap`} />
              <div className="absolute -bottom-3 end-0 w-[30%]">
                <Phone uid={`${u}-ph`} />
              </div>
            </div>
            <div className="mt-9">{featureRow}</div>
          </div>
        ) : (
          <div className="relative grid grid-cols-[1.1fr_1fr] items-center gap-12 px-14 py-14">
            {/* devices on the left (mirrored layout) */}
            <div className="relative ps-[12%]">
              <Laptop uid={`${u}-lap`} />
              <div className="absolute -bottom-6 start-0 w-[23%]">
                <Phone uid={`${u}-ph`} />
              </div>
            </div>
            <div>
              <p className="serif mb-4 text-2xl italic" style={{ color: "#8b5cf6" }}>
                Build smarter, together.
              </p>
              {headline}
              {featureRow}
            </div>
          </div>
        )}
      </div>

      {benefitRow}

      {!compact && (
        <>
          <div className={m ? "px-5 py-10 text-center" : "flex items-center justify-between px-14 py-14"} style={{ background: ink, color: "#fff" }}>
            <div>
              <p className={`${m ? "text-2xl" : "text-4xl"} font-extrabold`}>From site to handover.</p>
              <p className="mt-2 text-base" style={{ color: "rgba(255,255,255,.65)" }}>
                One place for projects, tasks, reports and your team.
              </p>
            </div>
            <span className={`${m ? "mt-6" : ""} inline-block rounded-xl px-6 py-3 text-sm font-bold text-white`} style={{ background: grad }}>
              Book a demo
            </span>
          </div>
          <div className="px-5 py-6 text-center text-xs" style={{ color: "var(--muted)" }}>
            Design concept by D.K.O.L
          </div>
        </>
      )}
    </div>
  );
}
