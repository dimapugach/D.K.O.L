import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

/**
 * Luxury beauty-salon concept: black and gold, serif headings and a hero photo
 * supplied by the site owner. Brand intentionally unnamed.
 */

type Device = "desktop" | "mobile";

const gold = "linear-gradient(180deg,#f3d58f 0%,#d6a95a 55%,#b9883d 100%)";

/* ---------- illustrations ---------- */

function Portrait({ mobile = false }: { mobile?: boolean }) {
  return (
    <Image
      src="/portfolio/salon-hero.webp"
      alt=""
      fill
      sizes={mobile ? "(min-width: 1024px) 220px, 40vw" : "(min-width: 1024px) 560px, 50vw"}
      className="object-cover"
      style={{ objectPosition: mobile ? "50% 0%" : "50% 8%" }}
    />
  );
}

function Tile({ i, u }: { i: number; u: string }) {
  const id = `${u}-t${i}`;
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={["#4a2c17", "#f1ddd2", "#e9d6c4", "#2b2320"][i % 4]} />
          <stop offset="1" stopColor={["#1c110a", "#d9b9aa", "#cdb39b", "#120e0c"][i % 4]} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${id}-g)`} />
      {i % 4 === 0 && (
        <g fill="none" strokeLinecap="round">
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <path key={k} d={`M${40 + k * 22} -10 C${10 + k * 22} 50 ${80 + k * 22} 90 ${40 + k * 22} 140 S${70 + k * 22} 200 ${50 + k * 22} 220`} stroke={k % 2 ? "#c58b4c" : "#8a5428"} strokeWidth="16" />
          ))}
          {[0, 2, 4].map((k) => (
            <path key={`h${k}`} d={`M${44 + k * 22} 10 C${22 + k * 22} 60 ${80 + k * 22} 90 ${44 + k * 22} 136`} stroke="#f3cf8c" strokeWidth="3" opacity="0.6" />
          ))}
        </g>
      )}
      {i % 4 === 1 && (
        <g>
          <path d="M30 210 C40 150 70 120 100 118 C130 116 160 140 172 210Z" fill="#e8b996" />
          {[0, 1, 2, 3].map((k) => (
            <g key={k} transform={`rotate(${-18 + k * 12} 100 150)`}>
              <rect x={72 + k * 16} y={58 + Math.abs(1.5 - k) * 10} width="15" height="70" rx="7.5" fill="#efc3a3" />
              <rect x={74 + k * 16} y={60 + Math.abs(1.5 - k) * 10} width="11" height="18" rx="5.5" fill="#e79aa8" />
              <rect x={76 + k * 16} y={62 + Math.abs(1.5 - k) * 10} width="3" height="10" rx="1.5" fill="#fff" opacity="0.6" />
            </g>
          ))}
        </g>
      )}
      {i % 4 === 2 && (
        <g>
          <ellipse cx="100" cy="190" rx="110" ry="40" fill="#f6efe6" />
          <path d="M30 140 C50 100 90 84 130 92 C160 98 178 118 182 140 C150 150 70 152 30 140Z" fill="#e4ad86" />
          <path d="M44 132 C66 108 110 100 150 112 C120 128 80 134 44 132Z" fill="#f4f0ea" opacity="0.9" />
          <path d="M120 118 q8 4 16 0" stroke="#7a4a30" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="40" cy="60" r="10" fill="#7a9a6a" />
          <circle cx="56" cy="52" r="8" fill="#8fb07c" />
          <rect x="150" y="40" width="16" height="34" rx="3" fill="#f3e6cf" />
          <path d="M158 30 q4 6 0 10 q-4 -4 0 -10Z" fill="#f3c46b" />
        </g>
      )}
      {i % 4 === 3 && (
        <g>
          <path d="M60 210 C60 150 80 110 116 104 C150 98 172 130 172 210Z" fill="#c98e66" />
          <path d="M92 116 C100 92 140 86 160 106 C170 116 172 132 170 146 C150 130 120 124 92 116Z" fill="#1c1410" />
          <path d="M104 160 C120 178 150 178 166 158 L166 186 C150 200 118 200 104 186Z" fill="#2a1d16" />
          <rect x="34" y="120" width="44" height="18" rx="9" fill="#cfcfcf" transform="rotate(-30 56 129)" />
          <rect x="70" y="102" width="18" height="10" rx="2" fill="#e8e8e8" transform="rotate(-30 79 107)" />
        </g>
      )}
    </svg>
  );
}

function IconCircle({ k }: { k: number }) {
  const paths = [
    "M9 7a2.5 2.5 0 1 1 0 .01M9 17a2.5 2.5 0 1 1 0 .01M11 8l9 8M11 16l9-8",
    "M12 4c2 3 2 6 0 9-2-3-2-6 0-9ZM12 13c-3-3-6-3-8-1 2 3 5 3 8 1ZM12 13c3-3 6-3 8-1-2 3-5 3-8 1ZM6 17h12",
    "M10 3h4v4h-4zM9 7h6l1 3v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9z",
  ];
  return (
    <span className="grid h-14 w-14 place-items-center rounded-full" style={{ border: "1.5px solid #d6a95a" }}>
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="#e3bd74" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={paths[k]} />
      </svg>
    </span>
  );
}

function GoldBtn({ children, outline = false }: { children: ReactNode; outline?: boolean }) {
  return (
    <span
      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold"
      style={outline ? { border: "1px solid #d6a95a", color: "#f0d8a8" } : { background: gold, color: "#21160c", boxShadow: "0 6px 20px rgba(214,169,90,.25)" }}
    >
      {children}
    </span>
  );
}

const services = [
  { name: "Haircut & styling", price: "Book →" },
  { name: "Colour & balayage", price: "Book →" },
  { name: "Manicure & gel", price: "Book →" },
  { name: "Facial treatment", price: "Book →" },
];

export function SalonSite({ device = "desktop", uid, compact = false }: { device?: Device; uid?: string; compact?: boolean }) {
  const m = device === "mobile";
  const u = uid ?? `salon-${device}`;
  const style = { "--bg": "#0f0b08", "--fg": "#f6ece0", "--muted": "#bba98f", "--line": "#3a2c1f" } as CSSProperties;
  const serif = "serif";
  const goldText: CSSProperties = { background: gold, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };

  return (
    <div className="mock min-h-full" data-device={device} style={style} dir="ltr" lang="en">
      {/* nav */}
      <div className={`flex items-center justify-between ${m ? "px-5 py-4" : "px-14 py-6"}`} style={{ borderBottom: "1px solid var(--line)" }}>
        <span className={`${serif} ${m ? "text-lg" : "text-xl"} tracking-[0.12em]`}>BEAUTY SALON</span>
        {m ? (
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <i className="block h-0.5 w-6" style={{ background: "var(--fg)" }} />
            <i className="block h-0.5 w-6" style={{ background: "var(--fg)" }} />
            <i className="block h-0.5 w-4" style={{ background: "var(--fg)" }} />
          </span>
        ) : (
          <div className="flex items-center gap-9 text-sm" style={{ color: "var(--muted)" }}>
            {["Services", "About", "Book", "Contact"].map((n) => (
              <span key={n}>{n}</span>
            ))}
            <GoldBtn outline>Book now</GoldBtn>
          </div>
        )}
      </div>

      {/* hero */}
      {m ? (
        <div className="relative aspect-[390/560] overflow-hidden">
          <div className="absolute inset-0">
            <Portrait mobile />
          </div>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(15,11,8,0) 40%,rgba(15,11,8,.92) 82%)" }} />
          <div className="absolute inset-x-0 bottom-0 px-5 pb-7">
            <p className={`${serif} text-4xl leading-[1.05]`}>
              Look Good.
              <br />
              <span style={goldText}>Feel Amazing.</span>
            </p>
            <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
              Hair · Nails · Beauty · Barber
            </p>
            <div className="mt-5">
              <GoldBtn>Book Appointment →</GoldBtn>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-[1fr_1.05fr] items-stretch">
          <div className="flex flex-col justify-center px-14 py-16">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em]" style={{ color: "#d6a95a" }}>
              Hair · Nails · Beauty · Barber
            </p>
            <p className={`${serif} text-6xl leading-[1.05]`}>
              Look Good.
              <br />
              <span style={goldText}>Feel Amazing.</span>
            </p>
            <p className="mt-6 text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              Premium beauty services in a calm, elegant space.
            </p>
            <div className="mt-9 flex gap-4">
              <GoldBtn>Book Appointment →</GoldBtn>
              <GoldBtn outline>Service menu</GoldBtn>
            </div>
          </div>
          <div className="relative aspect-square overflow-hidden">
            <Portrait />
          </div>
        </div>
      )}

      {/* gallery strip */}
      <div className={m ? "grid grid-cols-2 gap-3 px-5 py-6" : "grid grid-cols-4 gap-4 px-14 py-8"} style={{ background: "#17110c" }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="aspect-[4/3] overflow-hidden rounded-xl">
            <Tile i={i} u={u} />
          </div>
        ))}
      </div>

      {/* icons */}
      <div className={`flex items-center justify-center ${m ? "gap-6 py-8" : "gap-14 py-12"}`}>
        {[0, 1, 2].map((k) => (
          <IconCircle key={k} k={k} />
        ))}
      </div>

      {!compact && (
        <>
          {/* service menu */}
          <div className={m ? "px-5 pb-10" : "px-14 pb-16"}>
            <p className={`${serif} ${m ? "text-3xl" : "text-4xl"} mb-6`}>
              Service <span style={goldText}>menu</span>
            </p>
            <div className={m ? "flex flex-col" : "grid grid-cols-2 gap-x-14"}>
              {services.map((s) => (
                <div key={s.name} className="flex items-center justify-between py-4" style={{ borderBottom: "1px solid var(--line)" }}>
                  <span className="text-base">{s.name}</span>
                  <span className="text-sm" style={{ color: "#d6a95a" }}>
                    {s.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* booking */}
          <div className={m ? "px-5 py-10" : "flex items-center justify-between gap-10 px-14 py-14"} style={{ background: "#17110c", borderTop: "1px solid var(--line)" }}>
            <div>
              <p className={`${serif} ${m ? "text-3xl" : "text-4xl"}`}>
                Book your <span style={goldText}>visit</span>
              </p>
              <p className="mt-2 text-base" style={{ color: "var(--muted)" }}>
                Choose a service, a time and your stylist online.
              </p>
            </div>
            <div className={m ? "mt-6 flex flex-col gap-3" : "flex w-[42%] flex-col gap-3"}>
              {["Service", "Date & time"].map((f) => (
                <span key={f} className="rounded-xl px-4 py-3 text-sm" style={{ border: "1px solid var(--line)", color: "var(--muted)" }}>
                  {f}
                </span>
              ))}
              <GoldBtn>Book Appointment →</GoldBtn>
            </div>
          </div>

          {/* footer */}
          <div className={m ? "flex items-center justify-between px-5 py-6 text-xs" : "flex items-center justify-between px-14 py-8 text-sm"} style={{ borderTop: "1px solid var(--line)", color: "var(--muted)" }}>
            <span className={`${serif} tracking-[0.12em]`}>BEAUTY SALON</span>
            <span>Design concept by D.K.O.L</span>
          </div>
        </>
      )}
    </div>
  );
}
