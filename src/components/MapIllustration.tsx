import type { ReactNode } from "react";
import type { Language } from "@/lib/invitation-data";
import { MAJOR_ROADS, MAP_VIEW, MINOR_ROADS, PLACES, RIVER, ROUTE } from "@/lib/siem-reap-map";

const INK = "#4a3a22";

/** A lotus-bud tower with its receding tiers. Stands on (x, y). */
function Tower({ x, y, h, w }: { x: number; y: number; h: number; w: number }) {
  const tiers = 7;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth=".7" strokeLinejoin="round">
      <path d={`M${-w * 0.56} 0V${-h * 0.24}H${w * 0.56}V0Z`} fill="#d6b27a" />
      <path d={`M${-w * 0.14} 0V${-h * 0.15}Q0 ${-h * 0.21} ${w * 0.14} ${-h * 0.15}V0Z`} fill="#6d5230" stroke="none" />
      {Array.from({ length: tiers }, (_, i) => {
        const t = i / tiers;
        const half = w * 0.55 * Math.sqrt(1 - t ** 1.7);
        const top = w * 0.55 * Math.sqrt(1 - ((i + 0.9) / tiers) ** 1.7);
        const y0 = -h * (0.24 + t * 0.62), y1 = -h * (0.24 + ((i + 1) / tiers) * 0.62);
        return (
          <g key={i}>
            <path d={`M${-half} ${y0}Q${-half * 1.12} ${(y0 + y1) / 2} ${-top} ${y1}H${top}Q${half * 1.12} ${(y0 + y1) / 2} ${half} ${y0}Z`}
              fill={i % 2 ? "#dcb981" : "#e7c993"} />
            <path d={`M${half * 0.25} ${y0}L${top * 0.35} ${y1}H${top}Q${half * 1.12} ${(y0 + y1) / 2} ${half} ${y0}Z`} fill="#a77f49" opacity=".5" stroke="none" />
          </g>
        );
      })}
      <path d={`M${-w * 0.09} ${-h * 0.85}Q0 ${-h * 0.93} 0 ${-h}Q0 ${-h * 0.93} ${w * 0.09} ${-h * 0.85}Z`} fill="#e9b94f" />
    </g>
  );
}

function AngkorWat() {
  return (
    <g>
      {/* Moat, island and the western causeway */}
      <rect x="-58" y="-47" width="116" height="95" rx="3" fill="#86bfdc" stroke="#4d8fb5" strokeWidth="1.2" />
      <path className="ripple" d="M-54 -42H54M-54 43H54M-53 -36V38M53 -36V38" stroke="#e7f6fb" strokeWidth="1.4" fill="none" strokeDasharray="7 11" />
      <rect x="-46" y="-36" width="92" height="73" rx="2" fill="#bccb8a" stroke="#7f9655" strokeWidth=".8" />
      <path d="M-62 1H-30" stroke="#e8d3a2" strokeWidth="6" />
      {[[-39, -24], [-39, 28], [38, -26], [40, 26], [-22, -28], [22, -28], [-37, -12], [38, 0]].map(([x, y]) => (
        <g key={`${x},${y}`} fill="#6f9152"><circle cx={x} cy={y} r="4.6" /><circle cx={x + 3.6} cy={y + 2} r="3.4" fill="#86a75f" /></g>
      ))}
      <g transform="translate(0 32)">
        <ellipse cx="0" cy="1" rx="46" ry="4" fill="#5a6b3a" opacity=".35" />
        <Tower x={-23} y={-11} h={44} w={14} />
        <Tower x={23} y={-11} h={44} w={14} />
        <Tower x={0} y={-11} h={66} w={18} />
        <g stroke={INK} strokeWidth=".7">
          <path d="M-40 0V-13H40V0Z" fill="#dfbf88" /><path d="M-40 0V-13H40V0Z" fill="url(#map-stone)" stroke="none" />
          <path d="M-43 -13L-39 -18H39L43 -13Z" fill="#b98f55" />
          <path d="M-10 0V-17L0 -25L10 -17V0Z" fill="#ebcf9b" />
          <path d="M-3.6 0V-10Q0 -14 3.6 -10V0Z" fill="#6d5230" />
          <path d="M-36 0V-10M-31 0V-10M-26 0V-10M-21 0V-10M-16 0V-10M36 0V-10M31 0V-10M26 0V-10M21 0V-10M16 0V-10" strokeWidth="2" stroke="#8a683b" />
        </g>
        <Tower x={-36} y={0} h={31} w={11} />
        <Tower x={36} y={0} h={31} w={11} />
        <path d="M-46 0H46V4H-46Z" fill="#c79f63" stroke={INK} strokeWidth=".7" />
      </g>
    </g>
  );
}

function SugarPalm({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g data-spot={`${x} ${y} ${70 * s}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="2" cy="0" rx="9" ry="2.4" fill="#54602f" opacity=".28" />
      <g className="palm" style={{ animationDelay: `${-delay}s` }}>
        <path d="M-1.6 0Q-.4 -16 .4 -33L2.6 -33Q2 -16 2 0Z" fill="#8c6c43" stroke={INK} strokeWidth=".5" />
        {Array.from({ length: 13 }, (_, i) => {
          const a = -200 + i * 18.4;
          return (
            <g key={i} transform={`translate(1.5 -35) rotate(${a})`}>
              <path d="M0 0L9 -3.4L15 -2.2L13.6 0L15 2.2L9 3.4Z" fill={i % 2 ? "#6f9a4e" : "#547f3d"} stroke="#34552a" strokeWidth=".45" />
              <path d="M1 0H13M4 0L11 -2.2M4 0L11 2.2" stroke="#b9d08b" strokeWidth=".4" />
            </g>
          );
        })}
        <circle cx="-1.6" cy="-32" r="1.7" fill="#5b3a3f" /><circle cx="1.4" cy="-30.6" r="1.9" fill="#6d454b" /><circle cx="4.4" cy="-32" r="1.7" fill="#5b3a3f" />
      </g>
    </g>
  );
}

function Balloon() {
  return (
    <g className="balloon">
      <path d="M-11 -24L-4 -6M11 -24L4 -6M0 -22V-6" stroke={INK} strokeWidth=".6" />
      <circle cy="-44" r="25" fill="#f3d98f" stroke={INK} strokeWidth=".9" />
      <path d="M0 -69C-34 -60 -30 -28 -5 -20C-16 -34 -16 -56 0 -69Z" fill="#b9a5e2" />
      <path d="M0 -69C34 -60 30 -28 5 -20C16 -34 16 -56 0 -69Z" fill="#8fcdf0" />
      <path d="M0 -69C-9 -54 -9 -34 -2 -19H2C9 -34 9 -54 0 -69Z" fill="#fff6d8" />
      <path d="M-24.4 -48Q0 -39 24.4 -48M-23 -36Q0 -27 23 -36" stroke="#c4963f" strokeWidth="1.4" fill="none" />
      <path d="M-15 -60Q-20 -50 -17 -38" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".6" />
      <circle cy="-44" r="25" fill="url(#tx-ball)" stroke={INK} strokeWidth=".9" />
      <path d="M-6 -6H6L4.6 2H-4.6Z" fill="#a97842" stroke={INK} strokeWidth=".7" />
      <path d="M-5.6 -3H5.6M-2 -6V2M2 -6V2" stroke="#6d4a26" strokeWidth=".5" />
    </g>
  );
}

function Market() {
  return (
    <g stroke={INK} strokeWidth=".7" strokeLinejoin="round">
      <ellipse cx="0" cy="1" rx="38" ry="4" fill="#5d4a2c" opacity=".28" stroke="none" />
      <path d="M-30 0V-17H30V0Z" fill="#f1dcae" />
      <path d="M-34 -17L-24 -31H24L34 -17Z" fill="#c2694d" /><path d="M-34 -17L-24 -31H24L34 -17Z" fill="url(#map-tiles)" stroke="none" />
      <path d="M-16 -31L-10 -41H10L16 -31Z" fill="#d17c5c" /><path d="M-16 -31L-10 -41H10L16 -31Z" fill="url(#map-tiles)" stroke="none" />
      <path d="M-2.4 -41L0 -49L2.4 -41Z" fill="#e9b94f" />
      {[-24, -12, 0, 12, 24].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 6} -13H${x + 6}L${x + 7} -7.5Q${x + 3.5} -5.4 ${x} -7.5Q${x - 3.5} -5.4 ${x - 7} -7.5Z`} fill={["#b9a5e2", "#fff6d8", "#8fcdf0", "#fff6d8", "#cfdd92"][i]} />
          <path d={`M${x - 5} 0V-3.4H${x + 5}V0Z`} fill="#a97842" />
          {[-3, 0, 3].map((d) => <circle key={d} cx={x + d} cy={-4.4} r="1.5" fill={["#e07a4c", "#e9b94f", "#7fa653"][(i + d + 3) % 3]} strokeWidth=".3" />)}
        </g>
      ))}
    </g>
  );
}

/** The bride's home: a raised Khmer house dressed for the ceremony. */
function House() {
  return (
    <g stroke={INK} strokeWidth=".8" strokeLinejoin="round">
      <ellipse cx="0" cy="1" rx="42" ry="5" fill="#54602f" opacity=".32" stroke="none" />
      <path d="M-26 0V-15M-13 0V-15M0 0V-15M13 0V-15M26 0V-15" stroke="#7a5833" strokeWidth="3" />
      <path d="M-31 -15H31V-18.5H-31Z" fill="#a97842" />
      <path d="M-28 -18.5V-37H28V-18.5Z" fill="#f6e6c0" /><path d="M-28 -18.5V-37H28V-18.5Z" fill="url(#tx-round)" stroke="none" />
      <path d="M-28 -30H28M-28 -24H28" stroke="#cfae74" strokeWidth=".5" />
      <path d="M-22 -21V-33H-13V-21ZM13 -21V-33H22V-21Z" fill="#6ea6cc" />
      <path d="M-17.5 -21V-33M17.5 -21V-33" />
      <path d="M-5 -18.5V-34H5V-18.5Z" fill="#7c5630" />
      <path d="M-36 -36L-22 -53H22L36 -36Z" fill="#b8573f" /><path d="M-36 -36L-22 -53H22L36 -36Z" fill="url(#map-tiles)" stroke="none" /><path d="M-36 -36L-22 -53H22L36 -36Z" fill="url(#tx-fall)" stroke="none" />
      <path d="M-17 -48L0 -70L17 -48Z" fill="#cf6f51" /><path d="M-17 -48L0 -70L17 -48Z" fill="url(#map-tiles)" stroke="none" />
      <path d="M-8.5 -49.5L0 -61L8.5 -49.5Z" fill="#f3d58e" />
      <path d="M0 -70Q-1.6 -76 1.6 -81M-36 -36Q-41 -37 -42 -42M36 -36Q41 -37 42 -42" fill="none" stroke="#d9a441" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M-6 0L-3.4 -15H3.4L6 0Z" fill="#c4935a" />
      <path d="M-5.4 -3.6H5.4M-4.7 -7.4H4.7M-4 -11H4" strokeWidth=".6" />
      {/* Bunting in the couple's colours */}
      <path d="M-50 -22Q-40 -8 -27 -17M50 -22Q40 -8 27 -17M-50 4V-26M50 4V-26" fill="none" />
      {[-46, -41, -35, 35, 41, 46].map((x, i) => (
        <path key={x} d={`M${x - 2.4} ${-17 + (Math.abs(x) < 44 ? 3 : 0)}h4.8l-2.4 5.4Z`} fill={["#b9a5e2", "#fdf0b4", "#8fcdf0", "#cfdd92", "#b9a5e2", "#fdf0b4"][i]} strokeWidth=".4" />
      ))}
    </g>
  );
}

/** A remork: the motorbike-drawn carriage of Siem Reap. Faces right. */
function Remork() {
  return (
    <g className="remork" stroke={INK} strokeWidth=".7" strokeLinejoin="round">
      <ellipse cx="0" cy="1" rx="29" ry="2.6" fill="#4b3c22" opacity=".32" stroke="none" />
      <g className="remork-body">
        <path d="M-25 -7H-3L-1 -10H4" fill="none" strokeWidth="1.8" stroke="#6b4a28" />
        <path d="M-26 -7V-14Q-26 -17 -23 -17H-20V-11H-6V-17H-3V-7Z" fill="#9a4c8a" />
        <path d="M-26 -10H-3" stroke="#e9b94f" strokeWidth="1.1" />
        <path d="M-24 -16V-29M-5 -16V-29" strokeWidth="1.1" />
        <path d="M-28 -28Q-14.5 -37 -1 -28L-2 -25.6Q-14.5 -29 -27 -25.6Z" fill="#fbeec4" />
        <path d="M-27 -25.6l2 3 2 -3.6 2 3.4 2.2 -3.6 2 3.4 2.2 -3.4 2 3.4 2.2 -3.2 2 3.4 2 -3 2 3.4 1.6 -3" fill="none" stroke="#e0a63e" strokeWidth="1" />
        {/* The guests, with a gift */}
        <circle cx="-17.5" cy="-21" r="2.8" fill="#d9a47a" /><path d="M-20.4 -21.4Q-17.4 -26 -14.6 -21.6Q-17 -23 -20.4 -21.4" fill="#2c2118" />
        <path d="M-21 -11Q-21 -18 -17.4 -18T-14 -11Z" fill="#8fcdf0" />
        <circle cx="-10.4" cy="-20.6" r="2.7" fill="#e0ae85" /><path d="M-13.2 -20.6Q-10.4 -26 -7.6 -20.8L-7.4 -17.4Q-8.2 -22 -13.2 -20.6" fill="#2c2118" />
        <path d="M-13.6 -11Q-13.6 -17.6 -10.4 -17.6T-7 -11Z" fill="#fdf0b4" />
        <path d="M-15.8 -14.6h4.4v3.8h-4.4zM-13.6 -14.6v3.8" fill="#d8605c" strokeWidth=".5" />
        {/* Driver and motorbike */}
        <path d="M4 -6L9 -11H17L21 -15" fill="none" strokeWidth="2.6" stroke="#39506e" />
        <path d="M8 -10Q9 -14 14 -13L18 -10L14 -7Z" fill="#4a7ba6" />
        <path d="M6 -12H13" strokeWidth="2.2" stroke="#2c2118" />
        <path d="M8.6 -12.4Q7.6 -20 11.4 -21.4T15 -14L18.6 -9" fill="#cfdd92" />
        <path d="M12 -19L19.6 -16" strokeWidth="1.6" stroke="#d9a47a" />
        <circle cx="12.6" cy="-24" r="2.8" fill="#d9a47a" /><path d="M9 -24.4Q12.4 -30 16.2 -24.6Z" fill="#e9b94f" />
        <circle cx="22.4" cy="-14.4" r="1.3" fill="#fff3b8" />
      </g>
      {[[-15, 6], [6, 5.4], [21, 5.4]].map(([x, r]) => (
        <g key={x} transform={`translate(${x} ${-r + 1})`}>
          <g className="wheel">
            <circle r={r} fill="#efe2c2" strokeWidth="1.7" stroke="#2c2118" />
            <path d={`M${-r} 0H${r}M0 ${-r}V${r}M${-r * 0.7} ${-r * 0.7}L${r * 0.7} ${r * 0.7}M${-r * 0.7} ${r * 0.7}L${r * 0.7} ${-r * 0.7}`} strokeWidth=".5" />
            <circle r="1.2" fill="#e9b94f" strokeWidth=".4" />
          </g>
        </g>
      ))}
    </g>
  );
}

function Cloud({ y, delay, s }: { y: number; delay: number; s: number }) {
  return (
    <g className="map-cloud" style={{ animationDelay: `${-delay}s` }}>
      <g transform={`translate(0 ${y}) scale(${s})`}>
        <path d="M6 46Q30 40 60 46T118 45" stroke="#6b5a35" strokeWidth="9" opacity=".1" fill="none" strokeLinecap="round" />
        <path d="M10 24C0 24 -2 12 10 11C10 0 28 -4 35 5C44 -6 66 -2 66 9C82 4 92 24 76 24Z" fill="#fffdf6" stroke="#c9b88e" strokeWidth="1" />
        <path d="M16 18Q22 10 32 14M42 17Q50 7 60 14" stroke="#d9cba6" strokeWidth="1" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Lotus({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g data-spot={`${x} ${y} ${30 * s}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="4" rx="21" ry="8" fill="#8cc5de" stroke="#5a9cc0" strokeWidth=".8" />
      <path d="M-14 4a6 2.6 0 1 0 9 -2l-4 2zM7 7a5 2.2 0 1 0 6 -3l-3 2z" fill="#6f9a4e" stroke="#4b7336" strokeWidth=".5" />
      <path d="M0 4Q-11 3 -11 -5Q-5 -4 -3 -1Q-7 -6 -4 -11Q0 -8 0 -4Q0 -8 4 -11Q7 -6 3 -1Q5 -4 11 -5Q11 3 0 4Z" fill="#e9dcfa" stroke="#8069ad" strokeWidth=".7" />
      <path d="M0 4Q-4 -3 0 -10Q4 -3 0 4Z" fill="#fff8f2" stroke="#8069ad" strokeWidth=".6" />
    </g>
  );
}

/** Pops up from the paper. The scene sets --rise from 0 to 1. */
function PopUp({ at, name, scale = 1, children }: {
  at: { x: number; y: number }; name: string; scale?: number; children: ReactNode;
}) {
  return (
    <g data-spot={`${at.x} ${at.y} 130`} transform={`translate(${at.x} ${at.y}) scale(${scale})`}>
      <g className="pop-up" data-pop={name}>{children}</g>
    </g>
  );
}

function Label({ at, dy, text, strong, far }: {
  at: { x: number; y: number }; dy: number; text: string; strong?: boolean;
  /** Too far from home for the closing view. */
  far?: boolean;
}) {
  return (
    <g data-label={`${at.x} ${at.y + dy}`} transform={`translate(${at.x} ${at.y + dy})`} data-far={far} className={strong ? "map-label map-label-strong" : "map-label"}>
      <text textAnchor="middle">{text}</text>
    </g>
  );
}

const PALMS: [number, number, number][] = [
  [24, 278, 1.2], [182, 262, 0.9], [160, 330, 1.1], [30, 400, 1.2], [150, 420, 0.9], [548, 60, 1.2], [520, 330, 1.3], [556, 346, 1],
  [410, 250, 0.9], [392, 640, 1.2], [420, 655, 0.9], [540, 500, 1.1], [330, 850, 1.1], [356, 862, 0.85], [60, 720, 1], [505, 830, 1.15],
  [300, 330, 0.9], [388, 428, 0.95], [404, 440, 0.75], [300, 440, 0.8], [100, 560, 0.85], [-60, 180, 1.3], [-100, 520, 1.4], [-70, 780, 1.2],
  [660, 220, 1.4], [700, 600, 1.2], [670, 850, 1.3],
];

const PADDIES: [number, number, number, number, number][] = [
  [28, 292, 120, 84, -4], [330, 236, 60, 66, 10], [478, 130, 92, 110, 3], [480, 400, 96, 92, 0], [80, 34, 96, 66, 2],
  [340, 600, 62, 46, 8], [420, 800, 82, 60, -18], [470, 610, 70, 74, 0], [-150, 260, 130, 150, -3], [640, 340, 130, 170, 4], [-140, 620, 110, 110, 6], [650, 700, 120, 90, -5],
];

export function MapIllustration({ lang }: { lang: Language }) {
  const isKm = lang === "km";
  const { venue, angkorWat, oldMarket, balloon } = PLACES;
  return (
    <svg className="map-art" viewBox={`0 0 ${MAP_VIEW.width} ${MAP_VIEW.height}`} preserveAspectRatio="xMidYMid slice"
      role="img" aria-label={isKm
        ? "ផែនទីគំនូរ៖ ផ្លូវពីផ្សារចាស់ទៅគេហដ្ឋានខាងស្រី នៅខាងត្បូងអង្គរវត្ត"
        : "Illustrated map: the way from the Old Market to the bride's residence, south of Angkor Wat"}>
      <defs>
        <pattern id="paddy" width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 6h9" stroke="#8fa65c" strokeWidth=".8" /><path d="M2 5.6V2.6M4.5 5.6V2M7 5.6V2.6" stroke="#a9bd70" strokeWidth=".7" />
        </pattern>
        <pattern id="map-tiles" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0Q0 2 2 2T4 0M-2 2Q-2 4 0 4T2 2Q2 4 4 4T6 2" fill="none" stroke="#6d2a1c" strokeWidth=".45" opacity=".75" /></pattern>
        <pattern id="map-stone" width="6" height="4" patternUnits="userSpaceOnUse"><path d="M0 2H6M0 4H6M2 0V2M5 2V4" stroke="#7a5a30" strokeWidth=".35" opacity=".6" /></pattern>
        <radialGradient id="vignette"><stop offset=".62" stopColor="#8a6428" stopOpacity="0" /><stop offset="1" stopColor="#8a6428" stopOpacity=".17" /></radialGradient>
      </defs>

      <g data-camera="">
        <rect x="-700" y="-300" width="2000" height="1600" fill="#f4e7c8" />
        <g className="map-land" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {PADDIES.map(([x, y, w, h, r]) => (
            <g key={`${x},${y}`} data-spot={`${x + w / 2} ${y + h / 2} ${(w + h) / 2}`} transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>
              <rect x={x} y={y} width={w} height={h} rx="4" fill="#d5dda2" />
              <rect x={x} y={y} width={w} height={h} rx="4" fill="url(#paddy)" stroke="#a9b56f" strokeWidth="1.6" />
              <path d={`M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.48}H${x + w}`} stroke="#eee3ba" strokeWidth="2.6" />
            </g>
          ))}
          <path d={MINOR_ROADS} stroke="#cdb482" strokeWidth="3.6" /><path d={MINOR_ROADS} stroke="#fff8e4" strokeWidth="2.2" />
        </g>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g data-draw="river">
            <path pathLength={1} d={RIVER} stroke="#4d8fb5" strokeWidth="16" />
            <path pathLength={1} d={RIVER} stroke="#8cc8e4" strokeWidth="12.4" />
          </g>
          <path className="ripple river-light" d={RIVER} stroke="#f0fafd" strokeWidth="1.7" strokeDasharray="10 15 4 19" transform="translate(-2 0)" />
          <path className="ripple river-light" d={RIVER} stroke="#c9e8f5" strokeWidth="1.3" strokeDasharray="6 21" transform="translate(3 4)" />
          <g data-draw="roads" strokeLinecap="butt">
            <path pathLength={1} d={MAJOR_ROADS} stroke="#b08a4b" strokeWidth="7.4" />
            <path pathLength={1} d={MAJOR_ROADS} stroke="#fff3d2" strokeWidth="5" />
          </g>
          <path d={ROUTE} stroke="#7d3a2c" strokeOpacity=".3" strokeWidth="2.4" strokeDasharray="1 6.5" data-hint="" />
          <g data-draw="route">
            <path pathLength={1} d={ROUTE} stroke="#8a4b1d" strokeWidth="7" />
            <path pathLength={1} d={ROUTE} stroke="#eeb648" strokeWidth="4.4" />
          </g>
          <path data-route="" d={ROUTE} stroke="none" />
        </g>

        <Lotus x={428} y={212} s={1.1} /><Lotus x={210} y={320} /><Lotus x={432} y={560} s={0.9} />
        <Lotus x={-60} y={360} s={1.4} /><Lotus x={690} y={120} s={1.5} />
        {PALMS.map(([x, y, s], i) => <SugarPalm key={`${x},${y}`} x={x} y={y} s={s} delay={i * 0.7} />)}

        <PopUp at={angkorWat} name="wat"><AngkorWat /></PopUp>
        <PopUp at={{ x: balloon.x - 12, y: balloon.y + 48 }} name="balloon"><Balloon /></PopUp>
        <PopUp at={{ x: oldMarket.x - 46, y: oldMarket.y + 8 }} name="market" scale={0.95}><Market /></PopUp>

        <g transform={`translate(${venue.x} ${venue.y})`}>
          {[0, 1, 2].map((i) => <ellipse key={i} className="venue-ring" style={{ animationDelay: `${i * 0.9}s` }} rx="50" ry="22" cy="-2" fill="none" stroke="#d99a2b" strokeWidth="2.4" />)}
        </g>
        <PopUp at={{ x: venue.x + 2, y: venue.y - 4 }} name="house" scale={0.86}><House /></PopUp>
        <g data-remork=""><Remork /></g>
        <g transform={`translate(${venue.x + 2} ${venue.y - 74})`}>
          <g data-pin="">
            <g className="pin-heart">
              <path d="M0 0C-7 -13 -18 -19 -18 -32A18 18 0 0 1 18 -32C18 -19 7 -13 0 0Z" fill="#c8473d" stroke="#7a241d" strokeWidth="1.2" />
              <path d="M-12 -38Q-10 -45 -3 -46" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".65" />
              <path d="M0 -21C-11 -29 -11 -39 -5 -39Q-1 -39 0 -34.6Q1 -39 5 -39C11 -39 11 -29 0 -21Z" fill="#fff3d2" />
            </g>
          </g>
        </g>

        <g className="map-birds" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round">
          {[[0, 0], [16, 8], [30, 1], [-15, 9]].map(([x, y]) => <path key={x} className="bird" d={`M${x - 6} ${y - 3}Q${x - 2} ${y - 5} ${x} ${y}Q${x + 2} ${y - 5} ${x + 6} ${y - 3}`} />)}
        </g>
        <Cloud y={18} delay={6} s={1.1} /><Cloud y={318} delay={31} s={0.9} /><Cloud y={596} delay={18} s={1.2} />

        <Label at={angkorWat} dy={72} text={isKm ? "អង្គរវត្ត" : "Angkor Wat"} />
        <Label far at={{ x: balloon.x - 12, y: balloon.y }} dy={76} text={isKm ? "បាឡុងអង្គរ" : "Angkor Balloon"} />
        <Label at={{ x: oldMarket.x - 46, y: oldMarket.y }} dy={36} text={isKm ? "ផ្សារចាស់" : "Old Market"} />
        <Label at={{ x: 352, y: 690 }} dy={0} text={isKm ? "ស្ទឹងសៀមរាប" : "Siem Reap River"} />
        <g data-pop="label"><Label at={venue} dy={30} text={isKm ? "គេហដ្ឋានខាងស្រី" : "Bride's Residence"} strong /></g>
      </g>

      <rect className="map-shade" width="600" height="920" fill="url(#vignette)" />
    </svg>
  );
}

export function Compass() {
  return (
    <svg className="map-compass" viewBox="-40 -48 80 90" aria-hidden="true">
      <circle r="27" fill="#fbf2da" stroke="#b08a4b" strokeWidth="1.4" /><circle r="22.5" fill="none" stroke="#b08a4b" strokeWidth=".7" strokeDasharray="1.4 2.6" />
      <g className="needle">
        {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a + 45})`} d="M0 -17L3.4 0H-3.4Z" fill="#d9bd84" />)}
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a})`}><path d="M0 -29L5 0H0Z" fill={a ? "#8c661c" : "#8f2f27"} /><path d="M0 -29L-5 0H0Z" fill={a ? "#e2c278" : "#d8605c"} /></g>
        ))}
      </g>
      <circle r="2.6" fill="#fff3d2" stroke="#8c661c" />
      <text y="-33" textAnchor="middle" fontSize="13" fontWeight="700" fill="#6b4c14">N</text>
    </svg>
  );
}
