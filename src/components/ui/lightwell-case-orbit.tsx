"use client"

import React, { memo, useEffect, useRef, useState } from "react"

/* ------------------------------------------------------------------ data */

type Kind = "disc" | "bust" | "waves" | "stripes" | "burst" | "dots" | "skyline" | "pills"

export type OrbitCase = {
  client: string
  head: string
  line: string
  desc: string
  stat1: [string, string]
  stat2: [string, string]
  role: string
  channels: string
  year: string
  frame: string
  from: string
  to: string
  ink: string
  hot: string
  kind: Kind
  side: boolean
  /** Optional photo (URL or data URI). Without one the card draws its own poster art. */
  image?: string
  /** object-position for the photo, e.g. "50% 30%". */
  focus?: string
  /** Optional live project URL for the detail CTA button. */
  url?: string
}

export const LIGHTWELL_CASES: OrbitCase[] = [
  { client: "Malabar Brew Cafe", head: "Kerala soul", line: "Project 01 · Sip the Essence of Kerala", desc: "Website and table-booking experience for Malabar Brew Cafe — pairing warm Kerala coffeehouse heritage with online menu exploration and instant seat reservations, built by Quenoxa.", stat1: ["4.9★", "guest rating"], stat2: ["<1s", "page load"], role: "Web design, booking UI", channels: "Web · Menu · Booking", year: "2026", frame: "#6b1114", from: "#3a2416", to: "#140b07", ink: "#f6f0c6", hot: "#8c1d20", kind: "disc", side: false, image: "/cases/malabar-cafe.jpg", focus: "50% 45%", url: "https://malabar-cafe-three.vercel.app/" },
  { client: "Arasan Promoters", head: "Prime land", line: "Project 02 · Find Your Perfect Property", desc: "Real-estate discovery and lead-generation platform for Arasan Promoters in Mettupalayam & the Nilgiris foothills — featuring verified plots, auction listings, and instant WhatsApp specialist connect, built by Quenoxa.", stat1: ["100%", "verified titles"], stat2: ["1-click", "WhatsApp connect"], role: "Web platform, UI/UX", channels: "Web · Listings · WhatsApp", year: "2026", frame: "#16462b", from: "#e8efe9", to: "#1b4d30", ink: "#f7faf7", hot: "#c59b27", kind: "skyline", side: true, image: "/cases/arasan-promoters.jpg", focus: "55% 40%", url: "https://arasanpromoters.in/" },
  { client: "Logistix", head: "Smart freight", line: "Project 03 · Smarter Logistics. Stronger Deliveries.", desc: "Full-stack logistics management system for Logistix — featuring real-time shipment tracking, smart fleet analytics, role-based access, and team collaboration, built by Quenoxa.", stat1: ["99.9%", "live visibility"], stat2: ["4", "core modules"], role: "SaaS platform, UI/UX", channels: "Web App · Analytics · Fleet", year: "2026", frame: "#059669", from: "#0f172a", to: "#064e3b", ink: "#ecfdf5", hot: "#10b981", kind: "bust", side: true, image: "/cases/logistix.jpg", focus: "45% 40%", url: "https://logistix-manage.vercel.app/" },
  { client: "Meline Lash", head: "Lash studio", line: "Project 04 · Effortless Beauty & Booking", desc: "Luxury beauty and lash studio showcase for Meline Lash — featuring service menus, lookbook galleries, and seamless appointment booking, built by Quenoxa.", stat1: ["3.4x", "booking inquiries"], stat2: ["98%", "mobile score"], role: "Brand web, booking UI", channels: "Web · Booking · Beauty", year: "2026", frame: "#ff2d9b", from: "#ffc2dc", to: "#c4155f", ink: "#ffffff", hot: "#6b0436", kind: "burst", side: false, image: "/cases/meline-lash.png", focus: "50% 25%", url: "https://meline-lash-demo.vercel.app/" },
  { client: "Apex Clinic", head: "Care first", line: "Project 05 · Modern Doctor & Clinic Portal", desc: "Patient-friendly medical clinic website with doctor profiles, specialty treatments, and instant appointment scheduling, built by Quenoxa.", stat1: ["4.9★", "patient trust"], stat2: ["<1s", "page load"], role: "Healthcare web, UX", channels: "Web · Clinic · Booking", year: "2026", frame: "#0ea5e9", from: "#bae6fd", to: "#0369a1", ink: "#f0f9ff", hot: "#0c4a6e", kind: "waves", side: false, image: "/cases/apex-clinic.png", focus: "50% 25%", url: "https://demo-doctor-clinic-site.netlify.app/" },
  { client: "MD Creations", head: "Crafted", line: "Project 06 · Creative Studio & Portfolio", desc: "Bespoke creative agency and design showcase for MD Creations — highlighting visual storytelling, brand identity, and interactive case studies, built by Quenoxa.", stat1: ["40+", "brand launches"], stat2: ["100%", "custom UI"], role: "Creative direction, web", channels: "Web · Portfolio · Brand", year: "2026", frame: "#6a3df0", from: "#c4b5fd", to: "#4c1d95", ink: "#f5f3ff", hot: "#2e1065", kind: "skyline", side: true, image: "/cases/md-creations.png", focus: "50% 25%", url: "https://md-creations.vercel.app/" },
  { client: "FreshMart", head: "Daily fresh", line: "Project 07 · Online Grocery Storefront", desc: "Fast, mobile-first grocery e-commerce platform with category filtering, smart cart management, and instant checkout, built by Quenoxa.", stat1: ["+46%", "cart completion"], stat2: ["0.8s", "checkout flow"], role: "E-commerce, UI/UX", channels: "Web · Retail · Grocery", year: "2026", frame: "#14b86a", from: "#d6ffc4", to: "#1f9e5b", ink: "#04210f", hot: "#04210f", kind: "pills", side: true, image: "/cases/freshmart.png", focus: "50% 25%", url: "https://grocery-sigma-five.vercel.app/" },
  { client: "NovaCart", head: "Shop next", line: "Project 08 · Modern Retail Storefront", desc: "High-converting e-commerce retail experience featuring curated product grids, quick-view drawers, and streamlined checkout, built by Quenoxa.", stat1: ["+38%", "conversion lift"], stat2: ["99", "Lighthouse score"], role: "Storefront, frontend", channels: "E-Commerce · Retail", year: "2026", frame: "#e5241d", from: "#ff5a3c", to: "#8f0d0d", ink: "#fff3ea", hot: "#ffd2b8", kind: "disc", side: false, image: "/cases/novacart.png", focus: "50% 25%", url: "https://ecommercedemo-six.vercel.app/" },
  { client: "Ramify Shop", head: "Curated", line: "Project 09 · Boutique E-Commerce Experience", desc: "Editorial retail storefront for Ramify Shop — blending bold product merchandising with frictionless cart and wishlist interactions, built by Quenoxa.", stat1: ["2.8x", "session depth"], stat2: ["0.7s", "page speed"], role: "E-commerce, design", channels: "E-Commerce · Retail", year: "2026", frame: "#f59e0b", from: "#fef3c7", to: "#b45309", ink: "#1c1200", hot: "#451a03", kind: "stripes", side: true, image: "/cases/ramify-shop.png", focus: "50% 25%", url: "https://ramify-shop-love.vercel.app/" },
  { client: "VogueThread", head: "Wear bold", line: "Project 10 · Fashion & Apparel Store", desc: "Contemporary clothing e-commerce platform with lookbook collections, size-variant selectors, and responsive shopping bag, built by Quenoxa.", stat1: ["+52%", "mobile orders"], stat2: ["120+", "apparel SKUs"], role: "Fashion UI, storefront", channels: "E-Commerce · Apparel", year: "2026", frame: "#f1ece2", from: "#fff6e8", to: "#d6b89c", ink: "#14110d", hot: "#14110d", kind: "burst", side: true, image: "/cases/voguethread.png", focus: "50% 25%", url: "https://clothing-ecommerce-three.vercel.app/" },
  { client: "DineQR", head: "Scan & dine", line: "Project 11 · Smart QR Table Ordering", desc: "Contactless QR menu and table-ordering system for restaurants and cafes — enabling instant digital browsing and kitchen sync, built by Quenoxa.", stat1: ["3x", "faster ordering"], stat2: ["0", "app installs"], role: "Hospitality SaaS, UX", channels: "QR Menu · Hospitality", year: "2026", frame: "#ff7a1a", from: "#ffe3c4", to: "#c2410c", ink: "#2a0f00", hot: "#2a0f00", kind: "dots", side: false, image: "/cases/dineqr.png", focus: "50% 25%", url: "https://qr-system-taupe-six.vercel.app/" },
  { client: "ProDM Glamps", head: "Wild luxury", line: "Project 12 · Boutique Glamping & Stays", desc: "Immersive hospitality and glamping booking experience showcasing nature retreats, dome stays, and seasonal getaways, built by Quenoxa.", stat1: ["+61%", "direct bookings"], stat2: ["4.9★", "guest rating"], role: "Hospitality web, UI", channels: "Hospitality · Stays", year: "2026", frame: "#7a6a3e", from: "#d8c59a", to: "#4a3a1c", ink: "#fff8e6", hot: "#2c1f0a", kind: "skyline", side: true, image: "/cases/prodm-glamps.png", focus: "50% 25%", url: "https://prodm-glamps.vercel.app/" },
  { client: "SwiftBite", head: "Hot & fast", line: "Project 13 · On-Demand Food Delivery", desc: "Responsive food delivery web application with restaurant discovery, live cart updates, and streamlined order tracking, built by Quenoxa.", stat1: ["28m", "avg delivery flow"], stat2: ["+44%", "repeat orders"], role: "FoodTech UI, web app", channels: "Delivery · Hospitality", year: "2026", frame: "#ef4444", from: "#fecaca", to: "#991b1b", ink: "#fff1f2", hot: "#450a0a", kind: "disc", side: false, image: "/cases/swiftbite.png", focus: "50% 25%", url: "https://food-delivery-intekhab.vercel.app/" },
  { client: "Ramify Heart", head: "Pulse care", line: "Project 14 · Cardiac & Wellness Platform", desc: "Digital healthcare and wellness platform focused on heart health monitoring, preventive care, and guided patient journeys, built by Quenoxa.", stat1: ["99.4%", "uptime SLA"], stat2: ["24/7", "care access"], role: "HealthTech, UI/UX", channels: "Healthcare · Wellness", year: "2026", frame: "#e11d48", from: "#ffe4e6", to: "#9f1239", ink: "#fff1f2", hot: "#4c0519", kind: "waves", side: false, image: "/cases/ramify-heart.png", focus: "50% 25%", url: "https://theramify-s-heart.vercel.app/" },
  { client: "FVE Fitness", head: "Peak form", line: "Project 15 · Performance & Fitness Hub", desc: "High-energy fitness and training platform with program showcases, coaching plans, and member onboarding flows, built by Quenoxa.", stat1: ["+72%", "trial sign-ups"], stat2: ["4.8★", "member rating"], role: "Fitness web, motion", channels: "Fitness · Coaching", year: "2026", frame: "#b6f23a", from: "#16301a", to: "#0b1a10", ink: "#f4ffd9", hot: "#b6f23a", kind: "stripes", side: true, image: "/cases/fve-fitness.png", focus: "50% 25%", url: "https://fve-v1.vercel.app/" },
  { client: "Apex Garage", head: "Drive pure", line: "Project 16 · Automotive Service & Detailing", desc: "Sleek automotive workshop and detailing portal featuring service packages, inspection booking, and garage showcase, built by Quenoxa.", stat1: ["+49%", "service bookings"], stat2: ["6", "bay specialties"], role: "Automotive web, UI", channels: "Automotive · Service", year: "2026", frame: "#9aa6b8", from: "#1c2535", to: "#3d4e6b", ink: "#eef3ff", hot: "#79e0ff", kind: "disc", side: false, image: "/cases/apex-garage.png", focus: "50% 25%", url: "https://garage-g4d6-opal.vercel.app/" },
  { client: "The Journey Junction", head: "Explore India", line: "Project 17 · Discover New Adventures", desc: "Curated travel & expedition platform for The Journey Junction — from the serene Himalayas to vibrant cities, featuring package discovery and WhatsApp trip planning, built by Quenoxa.", stat1: ["5,000+", "happy travelers"], stat2: ["4.9★", "trip rating"], role: "Travel web, booking UX", channels: "Travel · Packages · WhatsApp", year: "2026", frame: "#df5a41", from: "#2c3e50", to: "#1a252f", ink: "#fff8f5", hot: "#df5a41", kind: "waves", side: true, image: "/cases/creative-canvas.jpg", focus: "50% 42%", url: "https://your-creative-canvas-85.vercel.app/" },
  { client: "Chirvex Resto", head: "Resto OS", line: "Project 18 · Restaurant Analytics & POS", desc: "All-in-one restaurant management and analytics suite for Chirvex Resto — unifying table turnover, revenue metrics, and ops control, built by Quenoxa.", stat1: ["+35%", "table efficiency"], stat2: ["Real-time", "POS metrics"], role: "SaaS dashboard, UI", channels: "SaaS · Analytics · F&B", year: "2026", frame: "#10b981", from: "#a7f3d0", to: "#065f46", ink: "#022c22", hot: "#022c22", kind: "pills", side: false, image: "/cases/chirvex-resto.png", focus: "50% 25%", url: "https://chirvex-resto.vercel.app/" },
]

/* ------------------------------------------------------------------ art */

function Art({ c, uid }: { c: OrbitCase; uid: string }) {
  const g = "kc-g" + uid
  const h = c.hot
  let body: React.JSX.Element
  switch (c.kind) {
    case "disc":
      body = (
        <g>
          <circle cx="58" cy="34" r="25" fill={"url(#" + g + "d)"} />
          {[31, 37, 43].map((r) => <circle key={r} cx="58" cy="34" r={r - 20} fill="none" stroke={h} strokeOpacity={0.35} strokeWidth="0.7" />)}
          <ellipse cx="50" cy="25" rx="7" ry="3.2" fill="#fff" fillOpacity={0.55} transform="rotate(-30 50 25)" />
          <path d="M12 58 Q40 46 70 56 T100 50 L100 66 L12 66Z" fill={h} fillOpacity={0.35} />
        </g>
      )
      break
    case "bust":
      body = (
        <g>
          <circle cx="62" cy="32" r="22" fill={h} fillOpacity={0.22} />
          <path d="M34 66 C34 50 46 46 62 46 C78 46 90 50 90 66Z" fill="#12082e" />
          <ellipse cx="62" cy="30" rx="10.5" ry="12.5" fill="#12082e" />
          <path d="M51 26 C52 18 60 14 68 16 C74 18 74 24 72 28" fill="none" stroke={h} strokeOpacity={0.55} strokeWidth="1.2" />
          <circle cx="53.5" cy="30" r="5.2" fill="none" stroke="#ff7a3c" strokeWidth="1.6" />
        </g>
      )
      break
    case "waves":
      body = (
        <g>
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={"M0 " + (28 + k * 9) + " Q20 " + (18 + k * 9) + " 40 " + (28 + k * 9) + " T80 " + (28 + k * 9) + " T120 " + (28 + k * 9) + " V70 H0Z"} fill={k % 2 ? "#0b6f8a" : "#46e0d2"} fillOpacity={0.5 + k * 0.1} />)}
          <circle cx="76" cy="20" r="8" fill="#fff" fillOpacity={0.35} />
          <circle cx="76" cy="20" r="3" fill="#fff" fillOpacity={0.8} />
        </g>
      )
      break
    case "stripes":
      body = (
        <g>
          {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={36 + k * 11} y="-10" width="5.5" height="90" fill={k % 2 ? "#ff5a1f" : "#fff6c9"} transform="rotate(24 60 33)" />)}
          <circle cx="68" cy="30" r="11" fill="#1a1300" />
          <path d="M60 40 L68 22 L76 40Z" fill="#fff2a8" />
        </g>
      )
      break
    case "burst": {
      const pts = Array.from({ length: 24 }, (_, k) => {
        const a = (k / 24) * Math.PI * 2
        const r = k % 2 ? 13 : 28
        return (60 + Math.cos(a) * r).toFixed(1) + "," + (34 + Math.sin(a) * r).toFixed(1)
      }).join(" ")
      body = (
        <g>
          <polygon points={pts} fill={h} fillOpacity={0.9} />
          <circle cx="60" cy="34" r="9" fill="#fff" />
        </g>
      )
      break
    }
    case "dots":
      body = (
        <g>
          {Array.from({ length: 45 }, (_, k) => {
            const cx = 12 + (k % 9) * 10.5
            const cy = 10 + Math.floor(k / 9) * 11
            const r = 0.8 + 3.6 * Math.max(0, 1 - Math.hypot(cx - 66, cy - 30) / 38)
            return <circle key={k} cx={cx} cy={cy} r={r} fill={h} fillOpacity={0.9} />
          })}
        </g>
      )
      break
    case "skyline":
      body = (
        <g>
          <circle cx="70" cy="24" r="14" fill="#fff6e8" fillOpacity={0.85} />
          {[[30, 30], [40, 20], [50, 36], [60, 16], [72, 28], [84, 38]].map(([x, t], k) => <rect key={k} x={x} y={t + 8} width="9" height={66 - t - 8} fill="#2a0f00" fillOpacity={0.88 - k * 0.04} />)}
          <path d="M20 14 L26 4 L32 14 Z" fill="#2a0f00" />
        </g>
      )
      break
    default:
      body = (
        <g>
          {[0, 1, 2, 3].map((k) => <rect key={k} x={26 + k * 5} y={8 + k * 14} width={56 - k * 5} height="10" rx="5" fill={k % 2 ? "#04210f" : "#fff"} fillOpacity={k % 2 ? 0.85 : 0.9} />)}
        </g>
      )
  }
  return (
    <svg viewBox="0 0 100 66" preserveAspectRatio="xMidYMid slice" className="kc-svg" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c.from} /><stop offset="1" stopColor={c.to} /></linearGradient>
        <radialGradient id={g + "d"} cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor={c.ink} /><stop offset="0.5" stopColor={c.from} /><stop offset="1" stopColor={c.to} /></radialGradient>
      </defs>
      <rect width="100" height="66" fill={"url(#" + g + ")"} />
      {body}
    </svg>
  )
}

/** "18M", "+33%", "2 days", "#1": counts the number up from zero each time `run` turns on. */
function CountUp({ value, run }: { value: string; run: boolean }) {
  const m = /^([^\d]*)(\d+(?:\.\d+)?)(.*)$/.exec(value)
  const [t, setT] = useState(1)
  useEffect(() => {
    if (!m || !run) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setT(1); return }
    let raf = 0
    const start = performance.now() + 220
    setT(0)
    const tick = (now: number) => {
      const k = clamp((now - start) / 1000, 0, 1)
      setT(1 - Math.pow(1 - k, 3))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, run])
  if (!m) return <>{value}</>
  const n = parseFloat(m[2])
  const dec = (m[2].split(".")[1] || "").length
  const shownN = (n * t).toFixed(dec)
  return (
    <span className="kc-num">
      <span aria-hidden="true">{m[1] + shownN + m[3]}</span>
      <span className="kc-sr">{value}</span>
    </span>
  )
}

/* ------------------------------------------------------------------ css */

const CSS =
  ".kc-root{position:relative;width:100%;overflow:hidden;isolation:isolate;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:var(--kc-bg);color:var(--kc-fg);transition:background-color .45s ease,color .45s ease;outline:none;user-select:none;-webkit-user-select:none;touch-action:none;--kc-gut:clamp(16px,3.2vw,48px)}" +
  ".kc-dark{--kc-bg:#050507;--kc-fg:#f4f2ee;--kc-dim:rgba(244,242,238,.55);--kc-pill:rgba(255,255,255,.09);--kc-pillb:rgba(255,255,255,.16);--kc-btn:#f4f2ee;--kc-btnfg:#0b0b0d;--kc-ray:rgba(255,255,255,.5);--kc-glow:rgba(255,255,255,.95)}" +
  ".kc-light{--kc-bg:#e9e8e5;--kc-fg:#0d0d0f;--kc-dim:rgba(13,13,15,.55);--kc-pill:rgba(255,255,255,.7);--kc-pillb:rgba(0,0,0,.08);--kc-btn:#0d0d0f;--kc-btnfg:#f4f2ee;--kc-ray:rgba(255,255,255,.95);--kc-glow:rgba(255,255,255,1)}" +
  ".kc-stage{position:absolute;inset:0;perspective:1400px;z-index:1}" +
  ".kc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  ".kc-num{font-variant-numeric:tabular-nums}" +
  ".kc-light-wrap{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:2;will-change:opacity,transform}" +
  ".kc-bloom{position:absolute;width:var(--kc-lw);height:var(--kc-lw);left:calc(var(--kc-lw)/-2);top:calc(var(--kc-lw)/-2);border-radius:50%;background:radial-gradient(closest-side,var(--kc-glow) 0,rgba(255,236,244,.42) 5%,rgba(255,220,236,.12) 18%,rgba(255,255,255,.03) 45%,rgba(255,255,255,0) 100%)}" +
  ".kc-rays{position:absolute;width:var(--kc-lw);height:var(--kc-lw);left:calc(var(--kc-lw)/-2);top:calc(var(--kc-lw)/-2);border-radius:50%;background:repeating-conic-gradient(from 0deg,var(--kc-ray) 0deg,rgba(255,255,255,0) 1.6deg,rgba(255,255,255,0) 15deg,var(--kc-ray) 15deg);-webkit-mask-image:radial-gradient(closest-side,#000 0,rgba(0,0,0,.4) 18%,transparent 62%);mask-image:radial-gradient(closest-side,#000 0,rgba(0,0,0,.4) 18%,transparent 62%);opacity:.25;will-change:transform}" +
  ".kc-rays2{transform:rotate(7deg) scale(.72);opacity:.16;background:repeating-conic-gradient(from 0deg,var(--kc-ray) 0deg,rgba(255,255,255,0) 1.4deg,rgba(255,255,255,0) 23deg,var(--kc-ray) 23deg)}" +
  ".kc-core{position:absolute;width:calc(var(--kc-lw)*.03);height:calc(var(--kc-lw)*.03);left:calc(var(--kc-lw)*-.015);top:calc(var(--kc-lw)*-.015);border-radius:50%;background:#fff;box-shadow:0 0 calc(var(--kc-lw)*.02) calc(var(--kc-lw)*.012) rgba(255,250,252,.95),0 0 calc(var(--kc-lw)*.09) calc(var(--kc-lw)*.03) rgba(255,214,232,.35)}" +
  ".kc-card{position:absolute;left:50%;top:50%;width:var(--kc-cw);height:var(--kc-ch);margin:calc(var(--kc-ch)/-2) 0 0 calc(var(--kc-cw)/-2);font-size:calc(var(--kc-cw)/20);transform-origin:50% 50%;transform-style:preserve-3d;visibility:hidden;will-change:transform}" +
  ".kc-slice{position:absolute;top:0;height:100%;overflow:hidden;opacity:var(--kc-o,0);backface-visibility:hidden;-webkit-backface-visibility:hidden}" +
  ".kc-face{position:absolute;top:0;height:100%;width:var(--kc-cw);border-radius:.75em;overflow:hidden;box-shadow:inset 0 0 0 .08em rgba(255,255,255,.2)}" +
  ".kc-veil{position:absolute;inset:0;background:var(--kc-bg);opacity:var(--kc-v,0);pointer-events:none}" +
  ".kc-shade{position:absolute;left:2%;right:2%;top:8%;bottom:-12%;border-radius:2em;background:radial-gradient(ellipse at center,rgba(0,0,0,.55) 0%,rgba(0,0,0,.22) 45%,rgba(0,0,0,0) 74%);opacity:0;pointer-events:none}" +
  ".kc-light .kc-shade{background:radial-gradient(ellipse at center,rgba(40,30,20,.34) 0%,rgba(40,30,20,.12) 45%,rgba(40,30,20,0) 74%)}" +
  ".kc-hit{position:absolute;inset:0;border:0;padding:0;margin:0;background:transparent;cursor:pointer;border-radius:.75em;color:inherit;font:inherit;text-align:left;transform:translateZ(2px)}" +
  ".kc-hit:focus-visible{outline:.25em solid #fff;outline-offset:.2em}" +
  ".kc-light .kc-hit:focus-visible{outline-color:#0d0d0f}" +
  ".kc-art{position:absolute;overflow:hidden;border-radius:.42em;pointer-events:none;background:rgba(0,0,0,.2)}" +
  ".kc-svg,.kc-img{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block}.kc-img{object-fit:cover}" +
  ".kc-head{position:absolute;pointer-events:none;font-family:Impact,'Arial Narrow Bold','Haettenschweiler',sans-serif;font-weight:400;line-height:.88;letter-spacing:.01em;text-transform:uppercase}" +
  ".kc-head-side{left:2.4%;top:6%;bottom:5.5%;width:23%;writing-mode:vertical-rl;transform:rotate(180deg);font-size:2.15em;line-height:.86;display:flex;align-items:center;justify-content:flex-start;text-transform:uppercase;overflow:hidden}" +
  ".kc-head-over{left:4%;top:3.4%;height:15%;max-width:64%;font-size:1.85em;line-height:1;text-transform:none;display:flex;align-items:center;white-space:nowrap;letter-spacing:-.005em}" +
  ".kc-badge{position:absolute;right:5.5%;top:8%;color:#fff;display:flex;align-items:center;gap:.35em;font-size:.62em;font-weight:800;letter-spacing:-.01em;pointer-events:none;white-space:nowrap;text-shadow:0 .05em .4em rgba(0,0,0,.45)}" +
  ".kc-band .kc-badge{top:6.2%;right:4.6%;color:inherit;text-shadow:none}" +
  ".kc-badge i{width:.72em;height:.72em;border-radius:50%;border:.2em solid currentColor;display:block;box-sizing:border-box}" +
  ".kc-sheen{position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(100deg,rgba(0,0,0,.22) 0,rgba(255,255,255,.0) 18%,rgba(255,255,255,.16) 46%,rgba(255,255,255,0) 62%,rgba(0,0,0,.18) 100%);mix-blend-mode:soft-light}" +
  ".kc-chip{position:absolute;left:0;top:0;display:flex;align-items:center;gap:.5em;padding:.45em .9em .45em .7em;border-radius:99em;background:#fff;color:#0b0b0d;font-size:.95em;font-weight:700;pointer-events:none;opacity:0;transform:translate(-50%,-160%);transition:opacity .18s ease;box-shadow:0 .4em 1.2em rgba(0,0,0,.3);white-space:nowrap}" +
  ".kc-chip i{width:.7em;height:.7em;border-radius:50%;display:block}" +
  ".kc-chip b{font-weight:500;opacity:.5}" +
  ".kc-hit:hover .kc-chip{opacity:1}" +
  ".kc-open-on .kc-hit:hover .kc-chip{opacity:0}" +
  ".kc-top{position:absolute;left:var(--kc-gut);right:var(--kc-gut);top:calc(var(--kc-s)*22px);height:calc(var(--kc-s)*44px);display:flex;align-items:flex-start;justify-content:space-between;z-index:30;pointer-events:none}" +
  ".kc-brand{display:flex;align-items:center;gap:calc(var(--kc-s)*10px);pointer-events:auto;text-decoration:none;color:inherit}" +
  ".kc-brand-icon{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0}" +
  ".kc-santa-hat{position:absolute;top:calc(var(--kc-s)*-11px);left:calc(var(--kc-s)*-5px);width:calc(var(--kc-s)*32px);height:calc(var(--kc-s)*24px);transform:rotate(-16deg);transform-origin:50% 80%;transition:transform .35s cubic-bezier(.2,.8,.2,1);pointer-events:none;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))}" +
  ".kc-brand:hover .kc-santa-hat{transform:rotate(-26deg) translateY(calc(var(--kc-s)*-2px))}" +
  ".kc-brand-text{display:flex;flex-direction:column;gap:calc(var(--kc-s)*2px)}" +
  ".kc-brand-word{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-weight:800;font-size:calc(var(--kc-s)*19px);line-height:1;letter-spacing:.14em}" +
  ".kc-brand-sub{font-size:calc(var(--kc-s)*9.5px);color:var(--kc-dim);letter-spacing:.22em;line-height:1.2;text-transform:uppercase}" +
  ".kc-nav{display:flex;gap:calc(var(--kc-s)*8px);align-items:center;transition:opacity .45s ease,transform .45s ease;pointer-events:auto}" +
  ".kc-open-on .kc-nav{opacity:0;transform:translateY(-8px);pointer-events:none}" +
  ".kc-pill{height:calc(var(--kc-s)*32px);padding:0 calc(var(--kc-s)*14px);border-radius:99em;border:0;background:var(--kc-pill);color:inherit;font:inherit;font-size:calc(var(--kc-s)*12px);font-weight:700;display:inline-flex;align-items:center;gap:.35em;cursor:pointer;text-decoration:none;box-shadow:inset 0 0 0 1px var(--kc-pillb);transition:background-color .3s ease,transform .3s ease}" +
  ".kc-pill:hover{transform:translateY(-1px)}" +
  ".kc-pill sup{font-size:.62em;opacity:.6;margin-top:-.5em}" +
  ".kc-round{width:calc(var(--kc-s)*32px);height:calc(var(--kc-s)*32px);padding:0;justify-content:center}" +
  ".kc-round svg{width:calc(var(--kc-s)*15px);height:calc(var(--kc-s)*15px);display:block}" +
  ".kc-close{position:absolute;right:var(--kc-gut);top:calc(var(--kc-s)*22px);z-index:40;opacity:0;pointer-events:none;transform:scale(.8);transition:opacity .4s ease .1s,transform .4s ease .1s}" +
  ".kc-open-on .kc-close{opacity:1;pointer-events:auto;transform:none}" +
  ".kc-foot{position:absolute;left:var(--kc-gut);right:var(--kc-gut);bottom:calc(var(--kc-s)*30px);z-index:20;display:flex;align-items:flex-end;justify-content:space-between;pointer-events:none;transition:opacity .3s ease,transform .3s ease}" +
  ".kc-open-on .kc-foot{opacity:0;transform:translate3d(0,8px,0);transition:opacity .16s ease,transform .16s ease}" +
  ".kc-meta{display:flex;flex-direction:column;gap:calc(var(--kc-s)*6px);transition:opacity .18s ease,transform .18s ease}" +
  ".kc-meta.kc-swap{opacity:0;transform:translate3d(0,8px,0);transition-duration:.14s}" +
  ".kc-meta.kc-in{transition:opacity .3s ease,transform .3s cubic-bezier(.2,.8,.2,1)}" +
  ".kc-count{font-size:calc(var(--kc-s)*10.5px);font-weight:700;letter-spacing:.04em;font-variant-numeric:tabular-nums}" +
  ".kc-count span{color:var(--kc-dim);font-weight:500}" +
  ".kc-title{display:flex;align-items:center;gap:calc(var(--kc-s)*12px);font-family:Impact,'Arial Narrow Bold','Haettenschweiler',sans-serif;font-weight:400;font-size:calc(var(--kc-s)*92px);line-height:.95;letter-spacing:-.005em;margin:0}" +
  ".kc-title i{width:calc(var(--kc-s)*14px);height:calc(var(--kc-s)*14px);border-radius:50%;display:block;flex:none;align-self:center;margin-top:calc(var(--kc-s)*10px)}" +
  ".kc-sub{font-size:calc(var(--kc-s)*11px);font-weight:700}" +
  ".kc-sub span{color:var(--kc-dim);font-weight:500}" +
  ".kc-hint{display:flex;align-items:center;gap:calc(var(--kc-s)*10px);font-size:calc(var(--kc-s)*10px);color:var(--kc-dim);margin-top:calc(var(--kc-s)*8px)}" +
  ".kc-hint:before{content:'';width:calc(var(--kc-s)*18px);height:1px;background:currentColor;display:block}" +
  ".kc-ticks{display:flex;align-items:flex-end;gap:calc(var(--kc-s)*7px);height:calc(var(--kc-s)*24px);pointer-events:auto}" +
  ".kc-tick{width:2px;height:calc(var(--kc-s)*8px);background:var(--kc-dim);opacity:.55;border-radius:1px;padding:0;border:0;position:relative;cursor:pointer;transform-origin:50% 100%}" +
  ".kc-tick:before{content:'';position:absolute;left:-5px;right:-5px;top:-10px;bottom:-4px}" +
  ".kc-detail{position:absolute;z-index:25;display:flex;flex-direction:column;justify-content:center;pointer-events:none}" +
  ".kc-detail>*{opacity:0;transform:translate3d(0,12px,0);transition:opacity .14s ease,transform .14s ease}" +
  ".kc-d-on{pointer-events:auto}" +
  ".kc-d-on>*{opacity:1;transform:translate3d(0,0,0);transition:opacity .32s ease,transform .36s cubic-bezier(.2,.8,.2,1)}" +
  ".kc-d-on>*:nth-child(1){transition-delay:.08s}.kc-d-on>*:nth-child(2){transition-delay:.11s}.kc-d-on>*:nth-child(3){transition-delay:.14s}.kc-d-on>*:nth-child(4){transition-delay:.17s}.kc-d-on>*:nth-child(5){transition-delay:.20s}.kc-d-on>*:nth-child(6){transition-delay:.23s}.kc-d-on>*:nth-child(7){transition-delay:.26s}" +
  ".kc-eyebrow{display:flex;align-items:center;gap:calc(var(--kc-s)*8px);font-size:calc(var(--kc-s)*11px);font-weight:700;color:var(--kc-dim)}" +
  ".kc-eyebrow i{width:calc(var(--kc-s)*7px);height:calc(var(--kc-s)*7px);border-radius:50%;display:block}" +
  ".kc-h2{font-family:Impact,'Arial Narrow Bold','Haettenschweiler',sans-serif;font-weight:400;font-size:calc(var(--kc-s)*58px);line-height:1;margin:calc(var(--kc-s)*8px) 0 0;letter-spacing:-.005em}" +
  ".kc-tag{font-size:calc(var(--kc-s)*15px);font-weight:700;margin:calc(var(--kc-s)*6px) 0 0}" +
  ".kc-desc{font-size:calc(var(--kc-s)*13px);line-height:1.55;color:var(--kc-dim);margin:calc(var(--kc-s)*14px) 0 0;max-width:34em}" +
  ".kc-stats{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--kc-s)*12px);margin:calc(var(--kc-s)*22px) 0 0;padding-bottom:calc(var(--kc-s)*14px);border-bottom:1px solid var(--kc-pillb)}" +
  ".kc-stats b{display:block;font-family:Impact,'Arial Narrow Bold',sans-serif;font-weight:400;font-size:calc(var(--kc-s)*28px);line-height:1.05}" +
  ".kc-stats>div>span{display:block;font-size:calc(var(--kc-s)*11px);color:var(--kc-dim);margin-top:calc(var(--kc-s)*2px)}" +
  ".kc-rows{margin:0;padding:0;list-style:none}" +
  ".kc-rows li{display:flex;justify-content:space-between;gap:12px;padding:calc(var(--kc-s)*9px) 0;border-bottom:1px solid var(--kc-pillb);font-size:calc(var(--kc-s)*11.5px);font-weight:700}" +
  ".kc-rows li span{color:var(--kc-dim);font-weight:500}" +
  ".kc-actions{display:flex;align-items:center;justify-content:space-between;margin-top:calc(var(--kc-s)*18px)}" +
  ".kc-cta{background:var(--kc-btn);color:var(--kc-btnfg);box-shadow:none;height:calc(var(--kc-s)*36px);padding:0 calc(var(--kc-s)*16px)}" +
  ".kc-arrows{display:flex;gap:calc(var(--kc-s)*8px)}" +
  ".kc-title-hide{opacity:0}" +
  "@keyframes kc-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}" +
  "@media (prefers-reduced-motion:reduce){.kc-root,.kc-detail>*,.kc-meta,.kc-nav,.kc-close,.kc-foot,.kc-chip{transition:none!important}.kc-rays{animation:none!important}}"

/* ------------------------------------------------------------------ component */

export type LightwellCaseOrbitProps = {
  /** Stage height. Give it a definite length: it never reads a parent's height. */
  height?: number | string
  /** "dark" or "light". The sun / moon button in the header flips it. */
  defaultTheme?: "dark" | "light"
  /** Studio name in the header. */
  studio?: string
  /** Contact address behind the Contact pill and the case-study button. */
  email?: string
  /** Project cards. Defaults to twelve placeholder cases. */
  cases?: OrbitCase[]
  className?: string
}

// #region maths
const wrap = (d: number, n: number) => ((((d + n / 2) % n) + n) % n) - n / 2
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
/** Place on the spiral: 0 = the active card, 1..N-1 = upcoming (winding into the light),
 *  -1..0 = the card that just left (flying out past the viewer). */
const spiralD = (i: number, pos: number, n: number) => {
  const d = (((i - pos) % n) + n) % n
  return d > n - 1 ? d - n : d
}
const snapTo = (t: number, dir: number) => {
  const f = t - Math.floor(t)
  if (dir > 0) return f > 0.12 ? Math.ceil(t) : Math.floor(t)
  return f < 0.88 ? Math.floor(t) : Math.ceil(t)
}
const A0 = (222 * Math.PI) / 180
// the ring is a circle tilted in depth: its near side (lower left) is bigger and wider than its far side (upper right)
const A_NEAR = (140 * Math.PI) / 180
const TILT = 0.31
const span = (n: number) => Math.min(8.4, n - 0.6)
const ringAt = (d: number, n: number) => {
  const T = span(n)
  const a = A0 - (d * Math.PI * 2) / T
  const f = 1 / (1 - TILT * Math.cos(a - A_NEAR))
  // the active card lifts off the ring towards the viewer
  const l = clamp(1 - d, 0, 1)
  const L = l * l * (3 - 2 * l)
  // the last few wind back into the light, where the next ones come from
  const inward = clamp((d - (T - 2.6)) / 2.6, 0, 1)
  const r = f * (1 - 0.6 * inward) * (1 + 0.55 * L)
  const s = f * (1 - 0.55 * inward) * (1 + 1.25 * L)
  const tail = clamp((T + 0.4 - d) / 1.6, 0, 1)
  // far cards sit a little deeper in the dark; the active card is always at full strength
  const depth = 0.8 + 0.2 * clamp((f - 0.76) / 0.69, 0, 1)
  const o = (L + (1 - L) * 0.88 * depth) * tail * tail * (3 - 2 * tail)
  return { a, r, s, o, z: Math.round(40 + f * 8 + L * 20 - inward * 10) }
}
const S0 = ringAt(0, 14).s
/** Pose on the ring: 0 = the active card, 1..N-1 = the ones after it, -1..0 = the card that just left. */
const spiral = (d: number, n: number) => {
  if (d < 0) {
    // leaving: carries on past the viewer, up and out, growing as it fades
    const k = -d
    const p = ringAt(0, n)
    const a = p.a + k * 0.32
    const r = p.r * (1 + 0.55 * k)
    const fade = 1 - k / 0.85
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, s: (p.s / S0) * (1 + 0.7 * k), o: fade <= 0 ? 0 : fade * fade * (3 - 2 * fade), z: 70 }
  }
  const p = ringAt(d, n)
  return { x: Math.cos(p.a) * p.r, y: Math.sin(p.a) * p.r, s: p.s / S0, o: p.o, z: p.z }
}
// #endregion

// SIDE widens the spiral horizontally on wide stages.
const SIDE = 1.08
// Each card is NS hinged slices laid on a cylinder segment (3 keeps 3D curvature while cutting DOM/GPU layers by 50%).
const NS = 3
const BEND_RING = 0.7
const BEND_OPEN = 0.1

const pad = (n: number) => (n < 10 ? "0" + n : "" + n)

const OrbitStyles = memo(function OrbitStyles() {
  return <style>{CSS}</style>
})

export default function LightwellCaseOrbit({
  height = "100svh",
  defaultTheme = "dark",
  studio = "Kedhareswer",
  email = "kedhareswer.12110626@gmail.com",
  cases = LIGHTWELL_CASES,
  className = "",
}: LightwellCaseOrbitProps) {
  const N = cases.length
  const rootRef = useRef(null as HTMLDivElement | null)
  const cardRefs = useRef([] as (HTMLDivElement | null)[])
  const lightRef = useRef(null as HTMLDivElement | null)
  const tickRefs = useRef([] as (HTMLButtonElement | null)[])
  const raysRef = useRef(null as HTMLDivElement | null)
  const st = useRef({
    pos: 0, target: 0, open: -1, openAmt: [] as number[], w: 1200, h: 700, snap: 0, drag: 0,
    reduced: false, visible: true, active: 0, dim: 0, lastOp: [] as string[], lastOv: [] as number[], lastBend: [] as string[],
  })
  const detailRef = useRef(null as HTMLDivElement | null)
  const sliceRefs = useRef([] as (HTMLDivElement | null)[][])
  const shadeRefs = useRef([] as (HTMLDivElement | null)[])
  const hitRefs = useRef([] as (HTMLButtonElement | null)[])
  const [theme, setTheme] = useState(defaultTheme)
  const [active, setActive] = useState(0)
  const [shown, setShown] = useState(0)
  const [metaPhase, setMetaPhase] = useState("")
  const [open, setOpen] = useState(-1)
  const [dIdx, setDIdx] = useState(0)
  const [dOn, setDOn] = useState(false)

  const goTo = (i: number) => {
    const s = st.current
    const base = Math.round(s.pos)
    s.target = base + wrap(i - base, N)
  }
  const openCase = (i: number) => {
    const s = st.current
    const wasClosed = s.open < 0
    s.open = i
    if (s.openAmt[i] !== undefined && s.openAmt[i] < 0.06) s.openAmt[i] = 0.06
    goTo(i)
    setOpen(i)
    if (wasClosed) {
      setDIdx(i)
      setDOn(true)
    }
  }
  const closeCase = () => {
    st.current.open = -1
    setOpen(-1)
  }
  const step = (dir: number) => {
    const s = st.current
    if (s.open >= 0) openCase((s.open + dir + N) % N)
    else s.target = Math.round(s.target) + dir
  }

  // title swap: blur out, change, blur in
  useEffect(() => {
    if (active === shown) return
    setMetaPhase("kc-swap")
    const a = setTimeout(() => {
      setShown(active)
      setMetaPhase("kc-in kc-swap")
      requestAnimationFrame(() => requestAnimationFrame(() => setMetaPhase("kc-in")))
    }, st.current.reduced ? 0 : 190)
    return () => clearTimeout(a)
  }, [active, shown])

  // detail swap
  useEffect(() => {
    if (open < 0) { setDOn(false); return }
    if (open === dIdx) { setDOn(true); return }
    setDOn(false)
    const a = setTimeout(() => { setDIdx(open); setDOn(true) }, st.current.reduced ? 0 : 80)
    return () => clearTimeout(a)
  }, [open, dIdx])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const s = st.current
    s.openAmt = cases.map(() => 0)
    s.lastOp = cases.map(() => "")
    s.lastOv = cases.map(() => 0)
    s.lastBend = cases.map(() => "")
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    s.reduced = mq.matches
    const onMq = () => { s.reduced = mq.matches }
    mq.addEventListener("change", onMq)

    const lay = { cw: 600, ch: 380, gut: 40, narrow: false, sc: 0.5, reach: 300, cx: 0, cy: 0, top: 80 }
    const measure = (w: number, h: number) => {
      s.w = w; s.h = h
      // the stacked phone layout is for portrait frames; a short landscape frame keeps the side-by-side one
      const narrow = w < 560 || (w < 720 && h > w)
      const gut = clamp(w * 0.032, 16, 48)
      const sv = clamp(Math.min(w / 1440, h / 820), narrow ? 0.62 : 0.55, 1.5)
      // the header (22 + 44 units) sits above the open card; the open card never runs under it
      const top = Math.round((22 + 44) * sv + (narrow ? 10 : 12))
      const room = h - top - 34
      let cw = narrow ? w - gut * 2 : Math.min(w * 0.56, room * 1.5)
      let ch = cw * 0.64
      if (!narrow && ch > room) { ch = room; cw = ch / 0.64 }
      Object.assign(lay, { cw, ch, gut, narrow, top })
      // on frames so small that the type stops shrinking, the ring gives way to it: smaller and further right
      const ex = narrow ? 0 : Math.max(0, sv / Math.min(w / 1440, h / 820) - 1)
      const activeW = narrow ? w * 0.5 : Math.min(w * 0.29, h * 0.52) / (1 + ex)
      lay.sc = activeW / cw
      const d0 = narrow ? Math.min(w * 0.25, h * 0.2) : Math.min(w * 0.155, h * 0.27) / (1 + ex * 0.6)
      lay.reach = d0
      lay.cx = w * (narrow ? 0.58 : 0.555 + 0.25 * ex)
      lay.cy = h * (narrow ? 0.47 : 0.54)
      root.style.setProperty("--kc-cw", cw.toFixed(1) + "px")
      root.style.setProperty("--kc-ch", ch.toFixed(1) + "px")
      root.style.setProperty("--kc-s", sv.toFixed(3))
      root.style.setProperty("--kc-gut", gut.toFixed(1) + "px")
      root.style.setProperty("--kc-lw", (Math.min(w, h * 1.5) * (narrow ? 0.9 : 0.62)).toFixed(0) + "px")
      const det = detailRef.current
      if (det) {
        if (narrow) {
          det.style.left = gut + "px"; det.style.right = gut + "px"; det.style.top = top + ch + 18 + "px"; det.style.bottom = "14px"
          det.style.justifyContent = "flex-start"
        } else {
          det.style.left = gut + cw + Math.max(32, gut * 1.4) + "px"; det.style.right = gut + "px"; det.style.top = top + "px"; det.style.bottom = "34px"
          det.style.justifyContent = "center"
        }
      }
    }
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect
      if (r.width > 0 && r.height > 0) measure(r.width, r.height)
    })
    ro.observe(root)

    // focus moving inside the clipped stage must never scroll it
    const onScroll = () => { if (root.scrollTop || root.scrollLeft) { root.scrollTop = 0; root.scrollLeft = 0 } }
    root.addEventListener("scroll", onScroll)

    const io = new IntersectionObserver((e) => { s.visible = e[0].isIntersecting })
    io.observe(root)

    let raf = 0
    let last = performance.now()
    const t0 = last

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!s.visible) { last = now; return }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const intro = s.reduced ? 1 : clamp((now - t0) / 1000 / (1.1 + N * 0.045), 0, 1)
      s.pos += (s.target - s.pos) * (s.reduced ? 1 : 1 - Math.exp(-dt * 9.5))
      if (Math.abs(s.target - s.pos) < 0.0005) s.pos = s.target
      const act = ((Math.round(s.pos) % N) + N) % N
      if (act !== s.active) { s.active = act; setActive(act) }
      // the ring dims fast when a case opens (~0.16 s) and comes back as it closes
      const dimGoal = s.open >= 0 ? 1 : 0
      s.dim = dimGoal > s.dim ? Math.min(1, s.dim + (s.reduced ? 1 : dt / 0.16)) : Math.max(0, s.dim - (s.reduced ? 1 : dt / 0.35))
      const dimG = s.dim * s.dim * (3 - 2 * s.dim)
      const openG = dimG
      const { cw, ch, w, h } = { cw: lay.cw, ch: lay.ch, w: s.w, h: s.h }
      // switching cases while open: the outgoing card clears out before the incoming one starts its flight
      let busy = false
      for (let i = 0; i < N; i++) if (i !== s.open && s.openAmt[i] > 0.3) busy = true
      for (let i = 0; i < N; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        // openAmt runs smoothly over ~0.38 s with immediate response on click
        const goal = s.open === i ? 1 : 0
        const stepO = s.reduced ? 1 : dt / 0.38
        const switching = s.open >= 0 && s.open !== i
        if (goal > s.openAmt[i]) { if (!busy || s.openAmt[i] > 0) s.openAmt[i] = Math.min(goal, s.openAmt[i] + stepO) }
        else s.openAmt[i] = Math.max(goal, s.openAmt[i] - stepO * (switching ? 2.8 : 1.25))
        const o = ease(clamp((s.openAmt[i] - (goal ? 0.04 : 0)) / (goal ? 0.96 : 0.92), 0, 1))

        const local = s.reduced ? 1 : easeOut(clamp(((now - t0) / 1000 - i * 0.045) / 0.75, 0, 1))
        // A ring tilted towards the viewer on its upper-left side, seen in perspective:
        // near cards are big and far from the light, far cards small and drawn in.
        const p = spiral(spiralD(i, s.pos, N), N)
        const sx = p.x * lay.reach * (lay.narrow ? 0.92 : SIDE)
        const sy = p.y * lay.reach
        let x = lay.cx - w / 2 + sx * local
        let y = lay.cy - h / 2 + sy * local
        const len = Math.hypot(sx, sy) || 1
        const nx = sx / len
        const ny = sy / len
        let rY = -nx * 34
        let rX = ny * 22
        let rZ = -nx * ny * 18 - 5
        let scale = lay.sc * p.s * (0.2 + 0.8 * local)
        let opacity = p.o * local
        let z = p.z

        // open pose: the ring dims first, then the card flattens and flies to the panel
        const ox = lay.narrow ? 0 : -w / 2 + lay.gut + cw / 2
        const oy = lay.narrow ? -h / 2 + lay.top + ch / 2 : (lay.top - 34) / 2
        x += (ox - x) * o; y += (oy - y) * o
        rY *= 1 - o; rX *= 1 - o; rZ *= 1 - o
        scale += (1 - scale) * o
        // the ring dims behind an open case; every card's resting opacity follows that, so nothing jumps
        // (the next case waits dimmed in the ring until the outgoing card has cleared out)
        if (s.open !== i || s.openAmt[i] === 0) opacity *= 1 - (lay.narrow ? 0.97 : 0.88) * dimG
        if (o > 0.001 || (s.open === i && s.openAmt[i] > 0)) {
          // a card handing over to the next case fades as it goes; a closing one stays solid back to the ring
          const solid = s.open >= 0 && s.open !== i ? s.openAmt[i] * s.openAmt[i] : Math.min(1, s.openAmt[i] * 2.2)
          opacity = opacity + (1 - opacity) * solid
          z = 70
        }
        const isHidden = opacity < 0.005
        el.style.visibility = isHidden ? "hidden" : "visible"
        if (!isHidden) {
          el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) rotateY(" + rY.toFixed(1) + "deg) rotateX(" + rX.toFixed(1) + "deg) rotateZ(" + rZ.toFixed(1) + "deg) scale(" + scale.toFixed(3) + ")"
          el.style.zIndex = "" + z
          // slices overlap by about 1.5 screen pixels whatever the card's scale, so their edges never open a seam
          const ov = Math.min(12, Math.ceil(1.5 / Math.max(0.05, scale)))
          if (ov !== s.lastOv[i]) { s.lastOv[i] = ov; el.style.setProperty("--kc-ov", ov + "px") }
        }
        const op = opacity.toFixed(3)
        if (op !== s.lastOp[i]) {
          s.lastOp[i] = op
          // slices stay nearly opaque and a veil in the page colour fades the card, so the
          // overlaps between slices never show as seams on a half-faded card
          const a = Math.min(1, opacity * 10)
          el.style.setProperty("--kc-o", a.toFixed(3))
          el.style.setProperty("--kc-v", (a > 0 ? 1 - opacity / a : 0).toFixed(3))
          const sh = shadeRefs.current[i]
          if (sh) sh.style.opacity = (opacity * opacity * 0.9).toFixed(3)
        }
        const hit = hitRefs.current[i]
        if (hit) hit.style.pointerEvents = opacity < 0.25 || (s.open >= 0 && s.open !== i) ? "none" : "auto"
        // bend: a cylinder segment in the ring, nearly flat once open
        const bend = BEND_RING + (BEND_OPEN - BEND_RING) * o
        const key = bend.toFixed(2) + "|" + cw.toFixed(0)
        if (key !== s.lastBend[i]) {
          s.lastBend[i] = key
          const R = cw / bend
          const sl = sliceRefs.current[i] || []
          for (let k = 0; k < NS; k++) {
            const e = sl[k]
            if (!e) continue
            const f = (k + 0.5) / NS - 0.5
            const phi = f * bend
            const dx = R * Math.sin(phi) - f * cw
            const dz = R * Math.cos(phi) - R
            e.style.transform = "translate3d(" + dx.toFixed(2) + "px,0," + dz.toFixed(2) + "px) rotateY(" + ((phi * 180) / Math.PI).toFixed(3) + "deg)"
          }
        }
      }
      const lt = lightRef.current
      if (lt) {
        lt.style.transform = "translate(" + lay.cx.toFixed(1) + "px," + lay.cy.toFixed(1) + "px)"
        lt.style.opacity = ((1 - openG * 0.92) * clamp(intro * 3, 0, 1)).toFixed(3)
      }
      if (raysRef.current) raysRef.current.style.transform = "rotate(" + (s.pos * 11 + (now - t0) * 0.002).toFixed(2) + "deg)"
      for (let i = 0; i < N; i++) {
        const t = tickRefs.current[i]
        if (!t) continue
        const d = Math.abs(wrap(i - s.pos, N))
        const k = Math.max(0, 1 - d)
        t.style.transform = "scaleY(" + (1 + 1.4 * k).toFixed(3) + ")"
        t.style.opacity = (0.45 + 0.55 * k).toFixed(3)
      }
    }
    raf = requestAnimationFrame(frame)

    const onWheel = (e: WheelEvent) => {
      if (s.open >= 0) return
      e.preventDefault()
      const k = e.deltaMode === 1 ? 16 : 1
      const dy = clamp((Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * k, -140, 140)
      if (dy === 0) return
      s.target += dy * 0.0032
      scheduleSnap(dy > 0 ? 1 : -1)
    }
    // settle on a whole card, committing in the direction of travel once it has moved a little
    const scheduleSnap = (dir: number) => {
      window.clearTimeout(s.snap)
      s.snap = window.setTimeout(() => { s.target = snapTo(s.target, dir) }, 75)
    }
    root.addEventListener("wheel", onWheel, { passive: false })

    let dragX = 0
    let dragY = 0
    let dragging = false
    let moved = 0
    const onDown = (e: PointerEvent) => {
      if (s.open >= 0) return
      if ((e.target as HTMLElement).closest(".kc-top,.kc-ticks")) return
      dragging = true; dragX = e.clientX; dragY = e.clientY; moved = 0; s.drag = 0
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - dragX
      const dy = e.clientY - dragY
      dragX = e.clientX
      dragY = e.clientY
      // Support both vertical touch/scroll drag (dy) and horizontal drag (dx)
      const primary = Math.abs(dy) >= Math.abs(dx) ? -dy : -dx
      moved += Math.hypot(dx, dy)
      if (moved > 6 && primary !== 0) {
        s.target += primary * 0.0065
        scheduleSnap(primary > 0 ? 1 : -1)
      }
      s.drag = moved
    }
    const onUp = () => { dragging = false; window.setTimeout(() => { s.drag = 0 }, 0) }
    root.addEventListener("pointerdown", onDown)
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onUp)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && s.open >= 0) { s.open = -1; setOpen(-1) }
      else if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); step(1) }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); step(-1) }
    }
    root.addEventListener("keydown", onKey)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mq.removeEventListener("change", onMq)
      window.clearTimeout(s.snap)
      root.removeEventListener("wheel", onWheel)
      root.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
      root.removeEventListener("keydown", onKey)
      root.removeEventListener("scroll", onScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [N])

  const cur = cases[shown] || cases[0]
  const det = cases[dIdx] || cases[0]
  const chipMove = (e: { nativeEvent: PointerEvent; currentTarget: HTMLElement }) => {
    const chip = e.currentTarget.querySelector(".kc-chip") as HTMLElement | null
    if (chip) { chip.style.left = e.nativeEvent.offsetX + "px"; chip.style.top = e.nativeEvent.offsetY + "px" }
  }

  return (
    <div
      ref={rootRef}
      className={"kc-root " + (theme === "dark" ? "kc-dark" : "kc-light") + (open >= 0 ? " kc-open-on" : "") + (className ? " " + className : "")}
      style={{ height }}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected work"
    >
      <OrbitStyles />

      <div className="kc-stage">
        <div className="kc-light-wrap" ref={lightRef} aria-hidden="true">
          <div className="kc-bloom" />
          <div ref={raysRef} style={{ position: "absolute", left: 0, top: 0 }}>
            <div className="kc-rays" />
            <div className="kc-rays kc-rays2" />
          </div>
          <div className="kc-core" />
        </div>

        {cases.map((c, i) => (
          <div key={i} className="kc-card" ref={(el) => { cardRefs.current[i] = el }}>
            <div className="kc-shade" ref={(el) => { shadeRefs.current[i] = el }} style={{ transform: "translateZ(-60px)" }} />
            {Array.from({ length: NS }, (_, k) => (
              <div
                key={k}
                className="kc-slice"
                aria-hidden="true"
                ref={(el) => { (sliceRefs.current[i] = sliceRefs.current[i] || [])[k] = el }}
                style={{ left: "calc(var(--kc-cw) * " + k + " / " + NS + " - var(--kc-ov, 1px))", width: "calc(var(--kc-cw) / " + NS + " + var(--kc-ov, 1px) * 2)" }}
              >
                <div className={"kc-face" + (c.side ? "" : " kc-band")} style={{ left: "calc(var(--kc-cw) * -" + k + " / " + NS + " + var(--kc-ov, 1px))", background: c.frame, color: c.ink }}>
                  <div className="kc-art" style={c.side ? { left: "27%", right: "3.2%", top: "4.8%", bottom: "4.8%" } : { left: "3.2%", right: "3.2%", top: "21.5%", bottom: "4.8%" }}>
                    {c.image ? <img className="kc-img" src={c.image} alt="" decoding="async" draggable={false} style={{ maxWidth: "none", objectPosition: c.focus || "50% 50%" }} /> : <Art c={c} uid={i + "-" + k} />}
                  </div>
                  <div className={"kc-head " + (c.side ? "kc-head-side" : "kc-head-over")}>{c.head}</div>
                  <div className="kc-badge"><i />{c.client}</div>
                  <span className="kc-sheen" />
                  <span className="kc-veil" />
                </div>
              </div>
            ))}
            <button
              type="button"
              className="kc-hit"
              ref={(el) => { hitRefs.current[i] = el }}
              aria-label={c.client + ", " + c.head + ": open case study"}
              onPointerMove={chipMove}
              onClick={() => { if (st.current.drag < 10) openCase(i) }}
            >
              <span className="kc-chip"><i style={{ background: c.frame }} />{c.client}<b>View</b></span>
            </button>
          </div>
        ))}
      </div>

      <div className="kc-top">
        <a className="kc-brand" href={"mailto:" + email} aria-label={studio + " Global Technologies"}>
          <span className="kc-brand-icon">
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              style={{ width: "calc(var(--kc-s)*34px)", height: "calc(var(--kc-s)*34px)", flexShrink: 0 }}
            >
              {/* Outer Q ring with bottom-right gap */}
              <path
                d="M 79.5 64.5 A 34 34 0 1 0 64.5 79.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="16"
                strokeLinecap="butt"
              />
              {/* Signature neon-green diagonal Q tail */}
              <polygon points="44,50 61,50 88,82 71,82" fill="#45E800" />
            </svg>
            {/* Festive Santa Hat perched on the Q logo */}
            <svg viewBox="0 0 64 48" className="kc-santa-hat" aria-hidden="true">
              <path d="M12 34 C14 14 28 6 48 12 C42 18 40 24 44 34 Z" fill="#dc2626" />
              <path d="M46 11 C52 13 56 20 53 26 C49 24 45 20 44 15 Z" fill="#b91c1c" />
              <circle cx="54" cy="26" r="5.5" fill="#f8fafc" />
              <rect x="8" y="31" width="40" height="9" rx="4.5" fill="#f8fafc" />
            </svg>
          </span>
          <div className="kc-brand-text">
            <span className="kc-brand-word">
              QUENO<span style={{ color: "#45E800" }}>X</span>Λ
            </span>
            <span className="kc-brand-sub">GLOBAL TECHNOLOGIES</span>
          </div>
        </a>
        <div className="kc-nav">
          <button type="button" className="kc-pill kc-round" aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></svg>
            )}
          </button>
          <button type="button" className="kc-pill" onClick={() => openCase(active)}>Index<sup>{N}</sup></button>
          <a className="kc-pill" href={"mailto:" + email}>Contact</a>
        </div>
      </div>

      <button type="button" className="kc-pill kc-round kc-close" aria-label="Close case study" onClick={closeCase}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>

      <div className="kc-foot">
        <div className={"kc-meta " + metaPhase}>
          <div className="kc-count">{pad(shown + 1)} <span>/ {pad(N)}</span></div>
          <h2 className="kc-title"><i style={{ background: cur.frame }} />{cur.client}</h2>
          <div className="kc-sub">{cur.line.split(" · ")[1]} <span>· {cur.channels.replace(/ · /g, " · ")} · {cur.year}</span></div>
          <div className="kc-hint">Scroll to travel · click a card to open</div>
        </div>
        <div className="kc-ticks" role="group" aria-label="Cases">
          {cases.map((c, i) => (
            <button key={i} type="button" className="kc-tick" aria-label={"Go to " + c.client} ref={(el) => { tickRefs.current[i] = el }} style={i === active ? { background: c.frame, opacity: 1 } : undefined} onClick={() => goTo(i)} />
          ))}
        </div>
      </div>

      <div className={"kc-detail" + (dOn ? " kc-d-on" : "")} ref={detailRef} aria-live="polite" aria-hidden={open < 0}>
        <div className="kc-eyebrow"><i style={{ background: det.frame }} />Case {pad(dIdx + 1)} / {pad(N)} · {det.year}</div>
        <h3 className="kc-h2">{det.client}</h3>
        <p className="kc-tag">{det.line.split(" · ")[1]}</p>
        <p className="kc-desc">{det.desc}</p>
        <div className="kc-stats">
          <div><b><CountUp value={det.stat1[0]} run={dOn} /></b><span>{det.stat1[1]}</span></div>
          <div><b><CountUp value={det.stat2[0]} run={dOn} /></b><span>{det.stat2[1]}</span></div>
        </div>
        <ul className="kc-rows">
          <li><span>Role</span>{det.role}</li>
          <li><span>Channels</span>{det.channels}</li>
        </ul>
        <div className="kc-actions">
          <a
            className="kc-pill kc-cta"
            href={det.url || "mailto:" + email}
            target={det.url ? "_blank" : undefined}
            rel={det.url ? "noopener noreferrer" : undefined}
          >
            {det.url ? "Visit live site" : "Full case study"} <span aria-hidden="true">↗</span>
          </a>
          <div className="kc-arrows">
            <button type="button" className="kc-pill kc-round" aria-label="Previous case" onClick={() => step(-1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="kc-pill kc-round" aria-label="Next case" onClick={() => step(1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

