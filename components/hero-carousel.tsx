import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/*
 * The services circling on a tilted 3D orbit over the hero video (styles in globals.css, .hc-*). CSS only: the
 * orbit turns on its own, pauses under the pointer, and every card links to its service.
 */
const CARDS: { color: string; icon: ReactNode }[] = [
  // Software development
  {
    color: "#f472b6",
    icon: (
      <>
        <rect x="6" y="10" width="52" height="44" rx="5" />
        <path className="hc-float" d="M23 25l-8 8 8 8" />
        <path className="hc-float hc-d2" d="M41 25l8 8-8 8" />
        <path className="hc-w hc-draw" d="M36 22l-8 22" />
      </>
    ),
  },
  // IT hardware supply
  {
    color: "#38bdf8",
    icon: (
      <>
        <g className="hc-lid">
          <rect x="12" y="12" width="40" height="28" rx="3" />
          <path className="hc-w hc-draw" d="M18 21h16M18 27h26M18 33h12" />
        </g>
        <path d="M5 47h54l-4 5H9z" />
      </>
    ),
  },
  // Networking
  {
    color: "#60a5fa",
    icon: (
      <>
        <path className="hc-flow" d="M32 32L12 12M32 32l20-20M32 32L12 52M32 32l20 20" />
        <circle className="hc-w hc-pulse" cx="32" cy="32" r="7" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="52" cy="12" r="5" />
        <circle cx="12" cy="52" r="5" />
        <circle cx="52" cy="52" r="5" />
      </>
    ),
  },
  // IT support
  {
    color: "#c084fc",
    icon: (
      <>
        <path d="M12 38v-8a20 20 0 0140 0v8" />
        <rect x="8" y="34" width="10" height="16" rx="4" />
        <rect x="46" y="34" width="10" height="16" rx="4" />
        <path d="M51 50c0 6-7 8-15 8" />
        <path className="hc-w hc-grow" d="M26 40V28" />
        <path className="hc-w hc-grow hc-d2" d="M32 44V24" />
        <path className="hc-w hc-grow hc-d1" d="M38 40V28" />
      </>
    ),
  },
  // Managed IT
  {
    color: "#fb923c",
    icon: (
      <>
        <g className="hc-spin">
          <circle cx="25" cy="27" r="11" />
          <path d="M25 10v6M25 38v6M8 27h6M36 27h6M13 15l4 4M33 35l4 4M37 15l-4 4M17 35l-4 4" />
        </g>
        <g className="hc-rspin">
          <circle className="hc-w" cx="47" cy="47" r="6" />
          <path className="hc-w" d="M47 36v5M47 53v5M36 47h5M53 47h5" />
        </g>
      </>
    ),
  },
  // Cybersecurity
  {
    color: "#4ade80",
    icon: (
      <>
        <path d="M32 6l22 8v16c0 14-9 23-22 28C19 53 10 44 10 30V14z" />
        <path className="hc-w hc-draw" d="M21 31l8 8 15-16" />
        <path className="hc-float" d="M18 32h28" opacity=".45" />
      </>
    ),
  },
  // Cloud
  {
    color: "#7dd3fc",
    icon: (
      <>
        <path d="M18 40C8 40 7 26 17 24c1-15 25-17 28-2 13-2 15 18 2 18" />
        <g className="hc-up">
          <path className="hc-w" d="M32 56V30M24 38l8-8 8 8" />
        </g>
      </>
    ),
  },
  // Digital marketing
  {
    color: "#fbbf24",
    icon: (
      <>
        <path d="M8 8v48h48" />
        <path className="hc-grow" d="M18 50V34" />
        <path className="hc-grow hc-d1" d="M28 50V24" />
        <path className="hc-grow hc-d2" d="M38 50V38" />
        <path className="hc-grow hc-d3" d="M48 50V18" />
        <path className="hc-w hc-draw" d="M16 26l12-12 10 9 16-15" />
      </>
    ),
  },
  // Recruitment
  {
    color: "#fb7185",
    icon: (
      <>
        <circle cx="24" cy="20" r="10" />
        <path d="M6 54c0-24 36-24 36 0" />
        <g className="hc-pulse">
          <path className="hc-w" d="M50 16v16M42 24h16" />
        </g>
        <path className="hc-w hc-draw" d="M42 46l6 6 11-12" />
      </>
    ),
  },
];

export function HeroCarousel({ services }: { services: readonly { href: string; title: string }[] }) {
  return (
    <div className="hc">
      <div className="hc-ring" style={{ "--n": services.length } as CSSProperties}>
        {/* A light running along the path, and ripples. */}
        <span aria-hidden="true" className="hc-comet" />
        <span aria-hidden="true" className="hc-ripple" />
        <span aria-hidden="true" className="hc-ripple hc-ripple-2" />
        <div aria-hidden="true" className="hc-rings">
          {[1, 2, 3, 4, 5].map((ring) => (
            <span key={ring} className={`hc-circle hc-circle-${ring}`} />
          ))}
          <span className="hc-heart" />
        </div>
        {services.map(({ href, title }, i) => {
          const { color, icon } = CARDS[i % CARDS.length];
          return (
            <Link key={href} href={href} className="hc-card" style={{ "--i": i, "--c": color } as CSSProperties}>
              <svg viewBox="0 0 64 64" aria-hidden="true">{icon}</svg>
              <b>{title}</b>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
