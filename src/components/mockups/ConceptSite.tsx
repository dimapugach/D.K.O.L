import type { CSSProperties, ReactNode } from "react";
import { themes, type ConceptId } from "./concepts";
import { ResidencesSite } from "./ResidencesSite";
import { SalonSite } from "./SalonSite";
import { BuildLandingSite } from "./BuildLandingSite";

/**
 * A miniature, fully drawn website used as a "design concept" visual.
 * Pure markup + SVG (no images), rendered inside a .mock-frame which
 * scales it to any width. Content is illustrative and brand names are fictional.
 */

type Device = "desktop" | "mobile";

type Copy = {
  brand: string;
  nav: string[];
  cta: string;
  kicker: string;
  title: string;
  text: string;
  primary: string;
  secondary: string;
  cardsTitle: string;
  cards: { title: string; text: string }[];
  galleryTitle: string;
};

const copy: Record<ConceptId, Copy> = {
  restaurant: {
    brand: "Olive & Ember",
    nav: ["Menu", "About", "Gallery", "Contact"],
    cta: "Book a table",
    kicker: "Mediterranean kitchen",
    title: "Fire-kissed flavours, made to share.",
    text: "Seasonal plates cooked over open flame, natural wines and a table waiting for you.",
    primary: "Reserve a table",
    secondary: "View menu",
    cardsTitle: "From our kitchen",
    cards: [
      { title: "Charred octopus", text: "Smoked paprika, lemon, herbs" },
      { title: "Lamb kofta", text: "Tahini, pickled onions, flatbread" },
      { title: "Burnt honey tart", text: "Orange blossom cream" },
    ],
    galleryTitle: "An evening at Olive & Ember",
  },
  cafe: {
    brand: "Clay & Crema",
    nav: ["Menu", "How it works", "Visit", "Contact"],
    cta: "Order now",
    kicker: "3D tactile menu café",
    title: "Food that pops off the menu.",
    text: "Every dish on our menu is a hand-made 3D clay model. See it, touch it, crave it.",
    primary: "See the menu",
    secondary: "Book a table",
    cardsTitle: "Touch the menu",
    cards: [
      { title: "Cappuccino", text: "Smooth, creamy & balanced · $4.50" },
      { title: "Cheese burger", text: "Juicy patty, melted cheddar · $11" },
      { title: "Margherita", text: "Basil, tomato & mozzarella · $13" },
    ],
    galleryTitle: "Handcrafted, painted, sealed",
  },
  realestate: {
    brand: "Haven Estates",
    nav: ["Buy", "Rent", "Sell", "Agents"],
    cta: "Book a viewing",
    kicker: "Homes & apartments",
    title: "Find a home that fits your life.",
    text: "Hand-picked properties, honest advice and a team that guides you from first viewing to keys.",
    primary: "Search properties",
    secondary: "Talk to an agent",
    cardsTitle: "Featured properties",
    cards: [
      { title: "Garden Villa", text: "4 bd · 3 ba · garden" },
      { title: "Skyline Loft", text: "2 bd · 2 ba · terrace" },
      { title: "Seaside Flat", text: "3 bd · 2 ba · sea view" },
    ],
    galleryTitle: "Neighbourhoods we love",
  },
  residences: {
    brand: "",
    nav: [],
    cta: "",
    kicker: "",
    title: "",
    text: "",
    primary: "",
    secondary: "",
    cardsTitle: "",
    cards: [],
    galleryTitle: "",
  },
  beauty: {
    brand: "Lumière",
    nav: ["Services", "Team", "Gallery", "Contact"],
    cta: "Book now",
    kicker: "Beauty studio",
    title: "Your glow, thoughtfully crafted.",
    text: "Skin, brows and hair rituals in a calm space designed around you.",
    primary: "Book an appointment",
    secondary: "Our services",
    cardsTitle: "Signature rituals",
    cards: [
      { title: "Glow facial", text: "Deep cleanse & hydration" },
      { title: "Brow design", text: "Shape, tint & lamination" },
      { title: "Silk blowout", text: "Wash, care & styling" },
    ],
    galleryTitle: "Moments from the studio",
  },
  construction: {
    brand: "NORTHBEAM",
    nav: ["Services", "Projects", "Process", "Contact"],
    cta: "Get a quote",
    kicker: "Construction & renovation",
    title: "We build what lasts.",
    text: "Residential and commercial construction delivered with precision, safety and clear communication.",
    primary: "Request a quote",
    secondary: "Our projects",
    cardsTitle: "What we build",
    cards: [
      { title: "New builds", text: "From foundation to finish" },
      { title: "Renovation", text: "Kitchens, baths, full homes" },
      { title: "Commercial", text: "Offices, retail, warehouses" },
    ],
    galleryTitle: "Project types",
  },
  fashion: {
    brand: "ATELIER NOVA",
    nav: ["New in", "Women", "Men", "Sale"],
    cta: "Cart (2)",
    kicker: "Autumn edit",
    title: "Quiet luxury for everyday.",
    text: "Considered pieces in natural fabrics, made to be worn for seasons.",
    primary: "Shop the collection",
    secondary: "Lookbook",
    cardsTitle: "New arrivals",
    cards: [
      { title: "Wool overcoat", text: "Camel" },
      { title: "Linen shirt", text: "Sand" },
      { title: "Knit sweater", text: "Forest" },
    ],
    galleryTitle: "Shop by category",
  },
  medical: {
    brand: "Clearview",
    nav: ["Departments", "Doctors", "Patients", "Contact"],
    cta: "Book a visit",
    kicker: "Family & specialist care",
    title: "Care that puts you first.",
    text: "Experienced doctors, modern diagnostics and appointments that fit your schedule.",
    primary: "Book an appointment",
    secondary: "Find a doctor",
    cardsTitle: "Our departments",
    cards: [
      { title: "Family medicine", text: "Check-ups & prevention" },
      { title: "Cardiology", text: "Heart health & diagnostics" },
      { title: "Pediatrics", text: "Gentle care for kids" },
    ],
    galleryTitle: "Your visit, step by step",
  },
};

/* ---------- illustrations (SVG, theme-aware) ---------- */

/* Clay-style 3D food models for the "cafe" concept (gradients ids are prefixed per instance). */
function ClayDefs({ u }: { u: string }) {
  return (
    <defs>
      <radialGradient id={`${u}-cup`} cx="35%" cy="30%" r="80%">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.6" stopColor="#efe8dc" />
        <stop offset="1" stopColor="#c9bca8" />
      </radialGradient>
      <radialGradient id={`${u}-coffee`} cx="40%" cy="35%" r="70%">
        <stop offset="0" stopColor="#c7894f" />
        <stop offset="0.55" stopColor="#7a4523" />
        <stop offset="1" stopColor="#4a2612" />
      </radialGradient>
      <radialGradient id={`${u}-bun`} cx="38%" cy="25%" r="85%">
        <stop offset="0" stopColor="#f6c77d" />
        <stop offset="0.55" stopColor="#d98d38" />
        <stop offset="1" stopColor="#9c5a1e" />
      </radialGradient>
      <linearGradient id={`${u}-patty`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8a4a2a" />
        <stop offset="1" stopColor="#4a2414" />
      </linearGradient>
      <linearGradient id={`${u}-crust`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f0b866" />
        <stop offset="1" stopColor="#b8702c" />
      </linearGradient>
      <radialGradient id={`${u}-pep`} cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#f06a4f" />
        <stop offset="1" stopColor="#a5241a" />
      </radialGradient>
      <linearGradient id={`${u}-page`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#efe3cb" />
        <stop offset="0.9" stopColor="#e9dbbf" />
        <stop offset="1" stopColor="#d5c4a2" />
      </linearGradient>
      <linearGradient id={`${u}-page2`} x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#efe3cb" />
        <stop offset="0.9" stopColor="#e9dbbf" />
        <stop offset="1" stopColor="#d5c4a2" />
      </linearGradient>
    </defs>
  );
}

function ClayCup({ x, y, s = 1, u }: { x: number; y: number; s?: number; u: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="20" rx="30" ry="8" fill="#000" opacity="0.18" />
      <ellipse cx="0" cy="14" rx="30" ry="9" fill={`url(#${u}-cup)`} />
      <ellipse cx="0" cy="12" rx="20" ry="5" fill="#d9cdb9" />
      <circle cx="21" cy="-1" r="7" fill="none" stroke="#e8dfd1" strokeWidth="4" />
      <path d="M-19 -12 Q-19 14 0 14 Q19 14 19 -12 Z" fill={`url(#${u}-cup)`} />
      <ellipse cx="0" cy="-12" rx="19" ry="6" fill="#f4eee4" />
      <ellipse cx="0" cy="-11.5" rx="16" ry="4.6" fill={`url(#${u}-coffee)`} />
      <path d="M-5 -12 q5 -3 10 0 q-5 2 -10 0z" fill="#f3dcc0" opacity="0.9" />
      <ellipse cx="-9" cy="-2" rx="3" ry="7" fill="#fff" opacity="0.55" />
    </g>
  );
}

function ClayBurger({ x, y, s = 1, u }: { x: number; y: number; s?: number; u: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="24" rx="30" ry="6" fill="#000" opacity="0.2" />
      <rect x="-26" y="8" width="52" height="13" rx="6.5" fill={`url(#${u}-bun)`} />
      <rect x="-28" y="1" width="56" height="10" rx="5" fill={`url(#${u}-patty)`} />
      <path d="M-24 1 L24 1 L14 9 L6 3 L-4 10 L-12 3 Z" fill="#f7c234" />
      <path d="M-29 -2 q5 5 10 0 q5 5 10 0 q5 5 10 0 q5 5 10 0 q5 5 10 0 q5 5 10 0 v4 h-60z" fill="#5fae3a" />
      <rect x="-22" y="-6" width="44" height="5" rx="2.5" fill="#d8432e" />
      <path d="M-27 -5 Q-27 -30 0 -30 Q27 -30 27 -5 Z" fill={`url(#${u}-bun)`} />
      <g fill="#fff4d6">
        <ellipse cx="-10" cy="-20" rx="2" ry="1.2" />
        <ellipse cx="3" cy="-24" rx="2" ry="1.2" />
        <ellipse cx="12" cy="-16" rx="2" ry="1.2" />
        <ellipse cx="-2" cy="-14" rx="2" ry="1.2" />
      </g>
      <ellipse cx="-12" cy="-22" rx="6" ry="3" fill="#fff" opacity="0.35" />
    </g>
  );
}

function ClayPizza({ x, y, s = 1, r = 0, u }: { x: number; y: number; s?: number; r?: number; u: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-30 -10 L30 -10 L2 26 Z" fill="#000" opacity="0.15" transform="translate(2 4)" />
      <path d="M-30 -12 Q0 -22 30 -12 L2 24 Z" fill="#f3c560" />
      <path d="M-26 -11 Q0 -19 26 -11 L2 19 Z" fill="#f8d77d" />
      <path d="M-31 -12 Q0 -24 31 -12 Q0 -16 -31 -12Z" fill={`url(#${u}-crust)`} stroke="#b8702c" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="-10" cy="-7" r="5" fill={`url(#${u}-pep)`} />
      <circle cx="9" cy="-6" r="5" fill={`url(#${u}-pep)`} />
      <circle cx="1" cy="6" r="4.5" fill={`url(#${u}-pep)`} />
      <circle cx="-3" cy="-2" r="1.8" fill="#4f9a3a" />
      <circle cx="14" cy="-12" r="1.8" fill="#4f9a3a" />
      <circle cx="6" cy="14" r="1.6" fill="#4f9a3a" />
    </g>
  );
}

function Ribbon({ x, y, w, label, color }: { x: number; y: number; w: number; label: string; color: string }) {
  return (
    <g>
      <path d={`M${x - 6} ${y} h${w + 12} l-5 6 5 6 h-${w + 12} l5 -6z`} fill={color} opacity="0.9" />
      <text x={x + w / 2} y={y + 9} textAnchor="middle" fontSize="8" fontWeight="800" letterSpacing="1.5" fill="#2e2119">{label}</text>
    </g>
  );
}

function MenuLine({ x, y, name, price }: { x: number; y: number; name: string; price: string }) {
  return (
    <g fill="#3a2a1e">
      <text x={x} y={y} fontSize="9" fontWeight="800">{name}</text>
      <text x={x + 94} y={y} fontSize="9" fontWeight="800" textAnchor="end">{price}</text>
      <rect x={x} y={y + 5} width="56" height="2" rx="1" fill="#3a2a1e" opacity="0.25" />
      <rect x={x} y={y + 10} width="40" height="2" rx="1" fill="#3a2a1e" opacity="0.18" />
    </g>
  );
}


function HeroArt({ id, u }: { id: ConceptId; u: string }) {
  const common = { className: "h-full w-full", preserveAspectRatio: "xMidYMid slice", "aria-hidden": true as const };
  switch (id) {
    case "restaurant":
      return (
        <svg viewBox="0 0 400 320" {...common}>
          <defs>
            <radialGradient id={`${u}-r-glow`} cx="50%" cy="45%" r="60%">
              <stop offset="0" stopColor="#f2b35b" stopOpacity="0.55" />
              <stop offset="1" stopColor="#17110d" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${u}-r-plate`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f7efe6" />
              <stop offset="1" stopColor="#d9cbbb" />
            </linearGradient>
          </defs>
          <rect width="400" height="320" fill="#2a1c13" />
          <rect width="400" height="320" fill={`url(#${u}-r-glow)`} />
          <ellipse cx="200" cy="175" rx="138" ry="118" fill="#0f0a07" opacity="0.45" />
          <circle cx="200" cy="160" r="122" fill={`url(#${u}-r-plate)`} />
          <circle cx="200" cy="160" r="92" fill="#efe3d4" />
          <circle cx="182" cy="150" r="40" fill="#c8572f" />
          <circle cx="226" cy="176" r="30" fill="#e0913d" />
          <circle cx="210" cy="128" r="18" fill="#7a8f3a" />
          <ellipse cx="160" cy="190" rx="22" ry="12" fill="#5f7a2a" transform="rotate(-25 160 190)" />
          <ellipse cx="240" cy="132" rx="16" ry="8" fill="#5f7a2a" transform="rotate(30 240 132)" />
          <circle cx="196" cy="183" r="6" fill="#2c3b14" />
          <circle cx="232" cy="150" r="5" fill="#2c3b14" />
          <circle cx="170" cy="132" r="4" fill="#f3d27a" />
          <path d="M320 40c10 20-8 30 2 52" stroke="#f6ede3" strokeOpacity="0.25" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M80 50c10 20-8 30 2 52" stroke="#f6ede3" strokeOpacity="0.18" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "cafe":
      return (
        <svg viewBox="0 0 400 320" {...common}>
          <ClayDefs u={u} />
          <rect width="400" height="320" fill="#efe5d3" />
          <rect x="18" y="26" width="364" height="276" rx="16" fill="#000" opacity="0.18" transform="translate(4 8)" />
          <rect x="18" y="26" width="364" height="276" rx="16" fill="#4a3326" />
          <rect x="30" y="36" width="168" height="256" rx="6" fill={`url(#${u}-page)`} />
          <rect x="202" y="36" width="168" height="256" rx="6" fill={`url(#${u}-page2)`} />
          <rect x="196" y="36" width="8" height="256" fill="#3a271c" opacity="0.35" />
          <Ribbon x={88} y={48} w={52} label="COFFEE" color="#f2c46b" />
          <ClayCup x={66} y={96} u={u} />
          <MenuLine x={98} y={92} name="Espresso" price="$3" />
          <ClayCup x={66} y={156} u={u} />
          <MenuLine x={98} y={152} name="Cappuccino" price="$4.5" />
          <ClayCup x={66} y={216} u={u} />
          <MenuLine x={98} y={212} name="Mocha" price="$5" />
          <text x="114" y="276" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#7a6553">see it · touch it · crave it</text>
          <Ribbon x={258} y={48} w={56} label="BURGERS" color="#f2c46b" />
          <ClayBurger x={238} y={98} s={0.9} u={u} />
          <MenuLine x={268} y={94} name="Classic" price="$10" />
          <ClayBurger x={238} y={160} s={0.9} u={u} />
          <MenuLine x={268} y={156} name="Cheese" price="$11" />
          <Ribbon x={262} y={190} w={44} label="PIZZA" color="#a9cf86" />
          <ClayPizza x={240} y={236} s={0.85} r={-8} u={u} />
          <MenuLine x={268} y={232} name="Margherita" price="$13" />
        </svg>
      );
    case "realestate":
      return (
        <svg viewBox="0 0 400 320" {...common}>
          <defs>
            <linearGradient id={`${u}-re-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#bcd3f0" />
              <stop offset="1" stopColor="#f3e6d3" />
            </linearGradient>
          </defs>
          <rect width="400" height="320" fill={`url(#${u}-re-sky)`} />
          <circle cx="320" cy="70" r="30" fill="#fff6e0" />
          <path d="M0 250 Q100 215 200 240 T400 230 V320 H0Z" fill="#9fbf8a" />
          <rect x="95" y="140" width="210" height="120" fill="#fbfaf7" />
          <path d="M80 148 L200 80 L320 148Z" fill="#1f3a68" />
          <rect x="120" y="170" width="44" height="40" fill="#9cc0e8" stroke="#1f3a68" strokeWidth="4" />
          <rect x="236" y="170" width="44" height="40" fill="#9cc0e8" stroke="#1f3a68" strokeWidth="4" />
          <rect x="182" y="196" width="36" height="64" fill="#c8a96a" />
          <circle cx="210" cy="230" r="3" fill="#1f3a68" />
          <rect x="250" y="98" width="20" height="34" fill="#8a7458" />
          <circle cx="58" cy="232" r="30" fill="#6f9a5b" />
          <rect x="54" y="240" width="8" height="30" fill="#7a5c3e" />
          <circle cx="350" cy="236" r="24" fill="#6f9a5b" />
        </svg>
      );
    case "beauty":
      return (
        <svg viewBox="0 0 400 320" {...common}>
          <rect width="400" height="320" fill="#f6e1dc" />
          <path d="M120 320 V170 a80 80 0 0 1 160 0 V320Z" fill="#e9c3c9" />
          <path d="M150 320 V180 a50 50 0 0 1 100 0 V320Z" fill="#fbf2ef" />
          <circle cx="200" cy="160" r="26" fill="#c7768a" opacity="0.85" />
          <circle cx="310" cy="80" r="34" fill="#f2cfa8" opacity="0.8" />
          <circle cx="80" cy="96" r="18" fill="#c7768a" opacity="0.35" />
          <rect x="182" y="232" width="14" height="44" rx="4" fill="#3b2529" opacity="0.8" />
          <rect x="204" y="222" width="18" height="54" rx="6" fill="#c7768a" />
          <rect x="207" y="210" width="12" height="14" rx="3" fill="#3b2529" opacity="0.8" />
          <path d="M60 300 q20 -60 50 -70" stroke="#8a6c70" strokeOpacity="0.4" strokeWidth="3" fill="none" />
          <ellipse cx="112" cy="230" rx="14" ry="7" fill="#9bb38a" transform="rotate(-30 112 230)" />
        </svg>
      );
    case "construction":
      return (
        <svg viewBox="0 0 400 320" {...common}>
          <defs>
            <linearGradient id={`${u}-c-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2a2c33" />
              <stop offset="1" stopColor="#3d3f46" />
            </linearGradient>
          </defs>
          <rect width="400" height="320" fill={`url(#${u}-c-sky)`} />
          <rect x="60" y="140" width="110" height="180" fill="#4a4c55" />
          <rect x="185" y="90" width="120" height="230" fill="#5a5c66" />
          {[0, 1, 2, 3, 4, 5].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}-${c}`} x={200 + c * 34} y={108 + r * 34} width="22" height="20" fill={(r + c) % 3 === 0 ? "#f5c518" : "#8b8d97"} opacity={(r + c) % 3 === 0 ? 0.9 : 0.5} />
            )),
          )}
          <path d="M330 320 V40 M330 40 H120 M330 70 H360 V96 H340" stroke="#f5c518" strokeWidth="8" fill="none" />
          <path d="M330 40 L300 70 M330 40 L360 70" stroke="#f5c518" strokeWidth="4" />
          <path d="M140 40 V96" stroke="#d4d4d8" strokeWidth="2" />
          <rect x="128" y="96" width="26" height="18" fill="#f5c518" />
          <path d="M0 300 H400 V320 H0Z" fill="#f5c518" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <path key={i} d={`M${i * 44} 300 l22 0 l-14 20 l-22 0Z`} fill="#121316" />
          ))}
        </svg>
      );
    case "fashion":
      return (
        <svg viewBox="0 0 400 320" {...common}>
          <rect width="400" height="320" fill="#e9e4dc" />
          <rect x="220" y="0" width="180" height="320" fill="#d8cfc2" />
          <path d="M150 60 q50 -20 100 0 l30 70 -30 10 v170 h-100 v-170 l-30 -10z" fill="#b88a5a" />
          <path d="M200 52 v258" stroke="#8e6741" strokeWidth="3" />
          <circle cx="192" cy="130" r="4" fill="#5c4026" />
          <circle cx="192" cy="170" r="4" fill="#5c4026" />
          <circle cx="192" cy="210" r="4" fill="#5c4026" />
          <path d="M170 56 l30 40 30 -40" fill="none" stroke="#8e6741" strokeWidth="4" />
          <rect x="300" y="40" width="70" height="8" rx="4" fill="#111" opacity="0.15" />
        </svg>
      );
    case "medical":
      return (
        <svg viewBox="0 0 400 320" {...common}>
          <defs>
            <linearGradient id={`${u}-m-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#cdeeea" />
              <stop offset="1" stopColor="#e9f6f4" />
            </linearGradient>
          </defs>
          <rect width="400" height="320" fill={`url(#${u}-m-bg)`} />
          <circle cx="200" cy="160" r="110" fill="#ffffff" />
          <circle cx="200" cy="160" r="110" fill="none" stroke="#0f766e" strokeOpacity="0.15" strokeWidth="14" />
          <rect x="176" y="104" width="48" height="112" rx="10" fill="#0f766e" />
          <rect x="144" y="136" width="112" height="48" rx="10" fill="#0f766e" />
          <path d="M60 250 h50 l14 -30 18 60 16 -44 10 14 h40" fill="none" stroke="#14b8a6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="330" cy="70" r="16" fill="#14b8a6" opacity="0.4" />
          <circle cx="70" cy="80" r="10" fill="#0f766e" opacity="0.3" />
        </svg>
      );
  }
}

function CardArt({ id, i, u = "ca" }: { id: ConceptId; i: number; u?: string }) {
  const t = themes[id];
  const hues: Record<ConceptId, string[]> = {
    restaurant: ["#6b3a22", "#4f3a1d", "#5a2f2a"],
    cafe: ["#f1e3c9", "#ead9bb", "#f3e7d1"],
    realestate: ["#c9d8ea", "#e7dcc8", "#cfe0d4"],
    residences: ["#e7e5e0", "#e7e5e0", "#e7e5e0"],
    beauty: ["#f1d3d3", "#efdcc8", "#e3d3ea"],
    construction: ["#2c2d33", "#33342b", "#2b3033"],
    fashion: ["#d8cfc2", "#e6e1d6", "#c9d3c2"],
    medical: ["#d7efec", "#e2f1ee", "#d8eaf3"],
  };
  const bg = hues[id][i % 3];
  return (
    <svg viewBox="0 0 200 130" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="200" height="130" fill={bg} />
      {id === "restaurant" && (
        <>
          <circle cx="100" cy="70" r="44" fill="#efe3d4" />
          <circle cx="100" cy="70" r="30" fill={["#c8572f", "#8a5a2b", "#d9a25b"][i % 3]} />
          <circle cx="112" cy="60" r="8" fill="#6c8a33" />
        </>
      )}
      {id === "cafe" && (
        <>
          <ClayDefs u={`${u}-c${i}`} />
          <rect width="200" height="130" fill={bg} />
          <ellipse cx="100" cy="112" rx="70" ry="10" fill="#d9c7a6" />
          {i % 3 === 0 && <ClayCup x={100} y={70} s={1.5} u={`${u}-c${i}`} />}
          {i % 3 === 1 && <ClayBurger x={100} y={72} s={1.5} u={`${u}-c${i}`} />}
          {i % 3 === 2 && <ClayPizza x={100} y={62} s={1.6} r={-6} u={`${u}-c${i}`} />}
        </>
      )}
      {id === "realestate" && (
        <>
          <rect x="50" y="56" width="100" height="56" fill="#fff" />
          <path d={`M40 60 L100 ${i === 1 ? 26 : 30} L160 60Z`} fill={t.accent} />
          <rect x="66" y="72" width="20" height="18" fill="#9cc0e8" />
          <rect x="114" y="72" width="20" height="18" fill="#9cc0e8" />
          <rect x="92" y="84" width="16" height="28" fill="#c8a96a" />
        </>
      )}
      {id === "beauty" && (
        <>
          <path d="M70 130 V70 a30 30 0 0 1 60 0 V130Z" fill="#fbf2ef" />
          <circle cx="100" cy="72" r={12 + i * 2} fill={t.accent} opacity="0.7" />
        </>
      )}
      {id === "construction" && (
        <>
          <rect x={40 + i * 6} y="40" width="50" height="90" fill="#4a4c55" />
          <rect x="100" y="24" width="60" height="106" fill="#5a5c66" />
          <rect x="110" y="40" width="14" height="12" fill="#f5c518" />
          <rect x="134" y="64" width="14" height="12" fill="#f5c518" />
        </>
      )}
      {id === "fashion" && (
        <>
          <path
            d={
              i === 0
                ? "M70 20 q30 -10 60 0 l18 40 -18 6 v64 h-60 v-64 l-18 -6z"
                : i === 1
                  ? "M72 24 q28 -10 56 0 l24 30 -16 10 -8 -8 v74 h-56 v-74 l-8 8 -16 -10z"
                  : "M66 28 q34 -12 68 0 l14 50 -14 4 v48 h-68 v-48 l-14 -4z"
            }
            fill={["#b88a5a", "#e7dccb", "#3f5a3a"][i % 3]}
          />
        </>
      )}
      {id === "medical" && (
        <>
          <circle cx="100" cy="66" r="34" fill="#fff" />
          <path d={["M86 66 h28 M100 52 v28", "M84 66 q8 -16 16 0 q8 16 16 0", "M88 58 a12 12 0 1 1 24 0 v16 h-24z"][i % 3]} stroke={t.accent} strokeWidth="6" fill="none" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/* ---------- page ---------- */

function Btn({ children, solid = true }: { children: ReactNode; solid?: boolean }) {
  return (
    <span
      className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold"
      style={
        solid
          ? { background: "var(--accent)", color: "var(--accent-fg)" }
          : { border: "1px solid var(--line)", color: "var(--fg)", background: "transparent" }
      }
    >
      {children}
    </span>
  );
}

export function ConceptSite({ id, device = "desktop", uid, compact = false }: { id: ConceptId; device?: Device; uid?: string; compact?: boolean }) {
  if (id === "construction") return <BuildLandingSite device={device} uid={uid} compact={compact} />;
  if (id === "beauty") return <SalonSite device={device} uid={uid} compact={compact} />;
  if (id === "residences") return <ResidencesSite device={device} uid={uid} compact={compact} />;
  const t = themes[id];
  const c = copy[id];
  const m = device === "mobile";
  const style = {
    "--bg": t.bg,
    "--fg": t.fg,
    "--muted": t.muted,
    "--accent": t.accent,
    "--accent-fg": t.accentFg,
    "--card": t.card,
    "--line": t.line,
  } as CSSProperties;
  const head = t.serif ? "serif font-semibold" : "font-extrabold tracking-tight";

  return (
    <div className="mock min-h-full" data-device={device} style={style} dir="ltr" lang="en">
      {/* nav */}
      <div className={m ? "flex items-center justify-between px-5 py-4" : "flex items-center justify-between px-14 py-6"} style={{ borderBottom: "1px solid var(--line)" }}>
        <span className={`${head} ${m ? "text-lg" : "text-xl"}`}>{c.brand}</span>
        {m ? (
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <i className="block h-0.5 w-6" style={{ background: "var(--fg)" }} />
            <i className="block h-0.5 w-6" style={{ background: "var(--fg)" }} />
            <i className="block h-0.5 w-4" style={{ background: "var(--fg)" }} />
          </span>
        ) : (
          <div className="flex items-center gap-9 text-sm" style={{ color: "var(--muted)" }}>
            {c.nav.map((n) => (
              <span key={n}>{n}</span>
            ))}
            <Btn>{c.cta}</Btn>
          </div>
        )}
      </div>

      {/* hero */}
      <div className={m ? "flex flex-col gap-6 px-5 pb-8 pt-7" : "grid grid-cols-[1.05fr_1fr] items-center gap-14 px-14 pb-16 pt-14"}>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
            {c.kicker}
          </p>
          <p className={`${head} ${m ? "text-4xl" : "text-6xl"} leading-[1.05]`}>{c.title}</p>
          <p className={`${m ? "mt-4 text-base" : "mt-6 text-lg"} leading-relaxed`} style={{ color: "var(--muted)" }}>
            {c.text}
          </p>
          <div className={m ? "mt-6 flex flex-col gap-3" : "mt-8 flex gap-4"}>
            <Btn>{c.primary}</Btn>
            <Btn solid={false}>{c.secondary}</Btn>
          </div>
          {id === "realestate" && !m && (
            <div className="mt-8 flex items-center gap-4 rounded-2xl p-3 text-sm shadow-sm" style={{ background: "var(--card)", border: "1px solid var(--line)", color: "var(--muted)" }}>
              <span className="flex-1 px-3">Location</span>
              <span className="flex-1 px-3" style={{ borderInlineStart: "1px solid var(--line)" }}>Property type</span>
              <span className="flex-1 px-3" style={{ borderInlineStart: "1px solid var(--line)" }}>Bedrooms</span>
              <Btn>Search</Btn>
            </div>
          )}
        </div>
        <div className={`${m ? "aspect-[4/3]" : "aspect-[5/4]"} overflow-hidden rounded-3xl`}>
          <HeroArt id={id} u={uid ?? `${id}-${device}`} />
        </div>
      </div>

      {/* cards */}
      <div className={m ? "px-5 pb-8" : "px-14 pb-16"}>
        <div className="mb-6 flex items-end justify-between">
          <p className={`${head} ${m ? "text-2xl" : "text-3xl"}`}>{c.cardsTitle}</p>
          {!m && <span className="text-sm" style={{ color: "var(--accent)" }}>View all →</span>}
        </div>
        <div className={m ? "flex flex-col gap-4" : "grid grid-cols-3 gap-6"}>
          {c.cards.map((card, i) => (
            <div key={card.title} className="overflow-hidden rounded-2xl" style={{ background: "var(--card)", border: "1px solid var(--line)" }}>
              <div className="aspect-[200/130]">
                <CardArt id={id} i={i} u={uid ?? `${id}-${device}`} />
              </div>
              <div className="p-5">
                <p className="text-lg font-bold">{card.title}</p>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {!compact && (
        <>
      {/* extra band */}
      <div className={m ? "px-5 py-8" : "px-14 py-14"} style={{ background: "var(--card)", borderTop: "1px solid var(--line)" }}>
        <p className={`${head} ${m ? "mb-5 text-2xl" : "mb-8 text-3xl"}`}>{c.galleryTitle}</p>
        <div className={m ? "grid grid-cols-2 gap-3" : "grid grid-cols-4 gap-5"}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="aspect-square overflow-hidden rounded-2xl">
              <CardArt id={id} i={i + 1} u={`${uid ?? `${id}-${device}`}-g`} />
            </div>
          ))}
        </div>
      </div>

      {/* booking / CTA band */}
      <div className={m ? "px-5 py-10" : "flex items-center justify-between gap-10 px-14 py-14"}>
        <div>
          <p className={`${head} ${m ? "text-2xl" : "text-4xl"}`}>{c.primary}</p>
          <p className="mt-2 text-base" style={{ color: "var(--muted)" }}>{c.text}</p>
        </div>
        <div className={m ? "mt-6 flex flex-col gap-3" : "flex w-[44%] flex-col gap-3"}>
          {["Name", "Phone"].map((f) => (
            <span key={f} className="rounded-xl px-4 py-3 text-sm" style={{ border: "1px solid var(--line)", color: "var(--muted)", background: "var(--bg)" }}>
              {f}
            </span>
          ))}
          <Btn>{c.cta}</Btn>
        </div>
      </div>

      {/* footer */}
      <div className={m ? "px-5 py-6 text-xs" : "flex justify-between px-14 py-8 text-sm"} style={{ borderTop: "1px solid var(--line)", color: "var(--muted)" }}>
        <span className={head}>{c.brand}</span>
        <span>Design concept by D.K.O.L</span>
      </div>
        </>
      )}
    </div>
  );
}

/** Frame that scales a concept site to its width. `aspect` = visible window. */
export function MockFrame({
  id,
  device = "desktop",
  aspect,
  scroll = false,
  className,
  uid,
  compact = false,
}: {
  id: ConceptId;
  device?: Device;
  aspect?: string;
  scroll?: boolean;
  className?: string;
  uid?: string;
  /** Only the top of the page (nav, hero, cards): lighter DOM for small previews. */
  compact?: boolean;
}) {
  return (
    <div
      className={`mock-frame relative w-full ${scroll ? "overflow-y-auto overscroll-contain" : "overflow-hidden"} ${className ?? ""}`}
      style={{ aspectRatio: aspect ?? (device === "mobile" ? "390 / 844" : "16 / 10"), background: themes[id].bg }}
    >
      <ConceptSite id={id} device={device} uid={uid} compact={compact} />
    </div>
  );
}
