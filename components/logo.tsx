import type { CSSProperties } from "react";

// The cloud is drawn as vector shapes, so it stays sharp at any size and screen density, and its
// circuit traces can be animated (.lc-*, in globals.css). The lettering is live vector text.
import copy from "@/content/common.json";

interface LogoProps {
  /** `white` turns the lettering white for dark backgrounds; the cloud always stays blue. */
  tone?: "color" | "white";
  className?: string;
}

const CLOUD =
  "M205 783C115 770 52 690 52 590C52 485 140 395 248 388C275 335 335 298 395 297C415 297 430 299 447 304C495 160 635 55 795 55C940 55 1068 143 1124 266C1145 261 1170 258 1195 258C1340 260 1455 378 1455 520C1455 665 1340 783 1195 783Z";

// Each circuit trace runs up from the cloud's base and ends in a ring.
const traces = [
  { d: "M573 783V636L626 578V413", x: 626, y: 380 },
  { d: "M706 783V584", x: 706, y: 551 },
  { d: "M796 783V481", x: 796, y: 448 },
  { d: "M1038 783V630L933 536V301", x: 933, y: 268 },
  { d: "M951 783V705", x: 951, y: 672 },
  { d: "M1133 783V705", x: 1133, y: 672 },
];

// Data "pixels" on the left side of the cloud: [x, y, size, round].
const pixels = [
  [286, 433, 34, 0],
  [224, 526, 50, 1],
  [363, 538, 31, 0],
  [239, 607, 50, 0],
  [360, 641, 56, 1],
  [180, 674, 35, 0],
  [296, 706, 58, 0],
] as const;

const order = (i: number) => ({ "--i": i }) as CSSProperties;

function CloudMark() {
  return (
    <svg viewBox="45 45 1418 745" aria-hidden="true" className="block h-10 w-auto max-[359px]:h-8 sm:h-11">
      <path d={CLOUD} fill="#006eff" />
      <g fill="none" stroke="#fff" strokeWidth="29" strokeLinejoin="round">
        {traces.map((trace, i) => (
          <path key={trace.d} className="lc-trace" d={trace.d} pathLength={1} style={order(i)} />
        ))}
      </g>
      <g fill="none" stroke="#58d8ff" strokeWidth="29" strokeLinejoin="round">
        {traces.map((trace, i) => (
          <path key={trace.d} className="lc-pulse" d={trace.d} pathLength={1} style={order(i)} />
        ))}
      </g>
      {traces.map((trace, i) => (
        <circle key={trace.d} className="lc-node" cx={trace.x} cy={trace.y} r="33" fill="#006eff" stroke="#fff" strokeWidth="23" style={order(i)} />
      ))}
      {pixels.map(([x, y, size, round], i) => (
        <rect key={`${x}-${y}`} className="lc-pixel" x={x} y={y} width={size} height={size} rx={round ? size / 2 : 0} fill="#58d8ff" style={order(i)} />
      ))}
    </svg>
  );
}

export function Logo({ tone = "color", className = "" }: LogoProps) {
  return (
    <span role="img" aria-label={copy.logo.Logo.arialabel01_cloute_technologies} translate="no" className={`notranslate logo inline-flex shrink-0 items-center gap-1.5 ${className}`}>
      <span className="logo-mark relative block shrink-0">
        <CloudMark />
      </span>
      {/* viewBox hugs the ink of "CLOUTE" at 100px; the second line is stretched to the same width. */}
      <svg
        viewBox="3 -76 413 116"
        aria-hidden="true"
        className={`logo-word block h-auto w-[7.625rem] shrink-0 overflow-visible max-[359px]:w-[6.5rem] font-display transition-colors duration-300 ease-(--ease-premium) sm:w-[8.5rem] xl:w-[9rem] ${
          tone === "white" ? "text-white" : "text-black"
        }`}
        fill="currentColor"
      >
        <text x="0" y="0" fontSize="100" fontWeight="800">{copy.logo.Logo.text02_cloute}</text>
        <text x="3" y="39" fontSize="33.5" fontWeight="800" textLength="413" lengthAdjust="spacing">{copy.logo.Logo.text03_technologies_pvt_ltd}</text>
      </svg>
    </span>
  );
}
