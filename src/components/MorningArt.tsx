const LINE = "#4d3322";
const SKIN = ["#c98f63", "#d9a47a", "#e2b189"];

interface PersonProps {
  x: number;
  look?: number;
  woman?: boolean;
  top: string;
  skirt: string;
  carry?: "fruit" | "flowers" | "box" | "baisey" | "drum" | "none";
  delay?: number;
  greet?: boolean;
  sash?: string;
}

/** Weaves, tiles, grain and soft light shared by every drawing on the page. */
export function ArtTextures() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <pattern id="tx-brocade" width="7" height="8" patternUnits="userSpaceOnUse">
          <path d="M3.5 .8L6 4L3.5 7.2L1 4Z" fill="none" stroke="#f6d684" strokeWidth=".55" />
          <path d="M3.5 2.7L4.5 4L3.5 5.3L2.5 4Z" fill="#f6d684" />
          <path d="M0 -.6L.6 0L0 .6ZM7 -.6L6.4 0L7 .6ZM0 7.4L.6 8L0 8.6ZM7 7.4L6.4 8L7 8.6Z" fill="#f6d684" />
        </pattern>
        <pattern id="tx-lace" width="4.6" height="4.6" patternUnits="userSpaceOnUse">
          <path d="M1.2 .4v1.6M.4 1.2h1.6M3.5 2.7v1.6M2.7 3.5h1.6" stroke="#fff" strokeWidth=".5" strokeLinecap="round" opacity=".75" />
        </pattern>
        <pattern id="tx-tiles" width="9" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 0Q0 4 4.5 4T9 0M-4.5 4Q-4.5 8 0 8T4.5 4Q4.5 8 9 8T13.5 4" fill="none" stroke="#6d2a1c" strokeWidth=".75" opacity=".7" />
          <path d="M1 1Q1.6 3 4.5 3.1M5.5 5Q6.1 7 9 7.1" fill="none" stroke="#ffc49b" strokeWidth=".6" opacity=".55" />
        </pattern>
        <pattern id="tx-wood" width="46" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 2Q12 .6 23 2T46 2M0 5Q9 6.4 20 5T46 5M0 7.6Q16 6.6 28 7.8T46 7.6" fill="none" stroke="#5e3715" strokeWidth=".6" opacity=".5" />
          <ellipse cx="31" cy="3.8" rx="3" ry=".9" fill="none" stroke="#5e3715" strokeWidth=".5" opacity=".5" />
        </pattern>
        {/* Light from the upper left, laid over any shape */}
        <linearGradient id="tx-round"><stop stopColor="#fff" stopOpacity=".34" /><stop offset=".38" stopColor="#fff" stopOpacity="0" /><stop offset=".62" stopColor="#3b1f3a" stopOpacity="0" /><stop offset="1" stopColor="#3b1f3a" stopOpacity=".4" /></linearGradient>
        <linearGradient id="tx-fall" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".24" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3b1f2a" stopOpacity=".36" /></linearGradient>
        <radialGradient id="tx-ball" cx=".34" cy=".3" r=".78"><stop stopColor="#fff" stopOpacity=".6" /><stop offset=".4" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#4a1f1a" stopOpacity=".42" /></radialGradient>
        <radialGradient id="tx-face" cx=".4" cy=".36" r=".72"><stop stopColor="#fff2df" stopOpacity=".5" /><stop offset=".55" stopColor="#fff2df" stopOpacity="0" /><stop offset="1" stopColor="#6b2f18" stopOpacity=".38" /></radialGradient>
        {([["gold", "#c08a35", "#fff0bd", "#d9a441"], ["lavender", "#7d62b8", "#efe7fc", "#a48bd6"], ["cream", "#d59b3e", "#fffdf0", "#eccb84"], ["sky", "#4f93c0", "#e6f5fd", "#8cc4e4"], ["sage", "#728c45", "#f3f6df", "#b8ca7c"]] as const).map(([id, deep, pale, tip]) => (
          <linearGradient key={id} id={`chan-${id}`} x2="0" y2="1"><stop stopColor={tip} /><stop offset=".5" stopColor={pale} /><stop offset="1" stopColor={deep} /></linearGradient>
        ))}
        <radialGradient id="chan-heart" cx=".36" cy=".32" r=".8"><stop stopColor="#fffbe6" /><stop offset=".5" stopColor="#eebf5c" /><stop offset="1" stopColor="#a56f1f" /></radialGradient>
        <linearGradient id="tx-gold" x2="0" y2="1"><stop stopColor="#fff0b8" /><stop offset=".4" stopColor="#e9b94f" /><stop offset="1" stopColor="#a56f1f" /></linearGradient>
      </defs>
    </svg>
  );
}

/** One shape: its colour, an optional weave, then the light. */
function Shaded({ d, fill, weave, light = "round" }: { d: string; fill: string; weave?: string; light?: string }) {
  return (
    <>
      <path d={d} fill={fill} />
      {weave && <path d={d} fill={`url(#tx-${weave})`} stroke="none" />}
      <path d={d} fill={`url(#tx-${light})`} stroke="none" />
    </>
  );
}

const Fruit = ({ x, y, r = 4, fill }: { x: number; y: number; r?: number; fill: string }) => (
  <>
    <circle cx={x} cy={y} r={r} fill={fill} strokeWidth=".6" />
    <circle cx={x} cy={y} r={r} fill="url(#tx-ball)" stroke="none" />
  </>
);

/** Traditional Cambodian tiered banana-leaf Baisey / Sladok shrine on a gilded pedestal tray. */
function BaiseyStand({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={LINE} strokeWidth=".75" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="0" cy="1" rx="14" ry="2.8" fill={LINE} opacity=".2" stroke="none" />
      {/* Gilded Khmer Phan pedestal (ជើងពានមាស) */}
      <path d="M-9 0H9L6 -6H-6Z" fill="url(#tx-gold)" />
      <path d="M-4 -6H4L3 -13H-3Z" fill="url(#tx-gold)" />
      <path d="M-13 -19H13L9 -13H-9Z" fill="url(#tx-gold)" />
      <path d="M-11 -17.4H11" stroke="#fff5cc" strokeWidth=".9" strokeDasharray="0 2.3" />
      {/* 3 conical tiers of folded green banana leaves (ស្លឹកចេកបាយសី) */}
      <Shaded d="M-11.5 -19Q-10 -29 0 -33Q10 -29 11.5 -19Z" fill="#5e8d41" light="round" />
      <path d="M-9 -19L-5 -28L-1 -19L3 -28L7 -19" fill="none" stroke="#9ec26a" strokeWidth=".75" />
      <Shaded d="M-8.5 -30Q-7 -39 0 -43Q7 -39 8.5 -30Z" fill="#6b9c4a" light="round" />
      <path d="M-6.5 -30L-3 -38L0 -30L3 -38L6.5 -30" fill="none" stroke="#b3d47d" strokeWidth=".7" />
      <Shaded d="M-5.5 -40Q-4.2 -48 0 -53Q4.2 -48 5.5 -40Z" fill="#77aa53" light="round" />
      {/* Jasmine & marigold blossom rings crowning each tier */}
      {[-19.5, -30.2, -40.2].map((ty, idx) => (
        <path
          key={ty}
          d={`M${-10 + idx * 2.5} ${ty}H${10 - idx * 2.5}`}
          stroke={idx === 1 ? "#f6c953" : "#fff9e8"}
          strokeWidth="2.1"
          strokeDasharray="0 2.7"
        />
      ))}
      {/* Golden lotus bud & auspicious candle spire atop the Baisey */}
      <path d="M0 -53V-61" stroke="#e9b94f" strokeWidth="1.5" />
      <path d="M0 -64Q-2.6 -60 0 -57Q2.6 -60 0 -64Z" fill="#fff2b5" stroke="#d48926" strokeWidth=".6" />
    </g>
  );
}

/** Paired traditional Khmer ceremonial banana tree & sugarcane stalks (ដើមចេក និង ដើមអំពៅ) flanking the wedding pavilion. */
function CeremonialFlora({ x, flip = false }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`} stroke={LINE} strokeWidth=".85" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="0" cy="2" rx="22" ry="3.8" fill={LINE} opacity=".18" stroke="none" />
      {/* Decorative carved terracotta / gold pot */}
      <path d="M-12 0L-15 -18H15L12 0Z" fill="#b8573f" />
      <path d="M-12 0L-15 -18H15L12 0Z" fill="url(#tx-round)" stroke="none" />
      <path d="M-16.5 -18H16.5V-14H-16.5Z" fill="url(#tx-gold)" />
      <path d="M-12.6 -9H12.6" stroke="#f3cf6e" strokeWidth="1" strokeDasharray="0 3" />
      {/* Tall jointed sugarcane stalks (ដើមអំពៅ) */}
      <path d="M-5 -18Q-8 -58 -10 -108M3 -18Q5 -62 7 -114" stroke="#7d9d45" strokeWidth="3.2" fill="none" />
      <path d="M-6.2 -40H-3.6M-7.6 -62H-5M-8.8 -84H-6.2M2.5 -44H5.3M4 -68H6.8M5.4 -90H8.2" stroke="#d7e4a0" strokeWidth="1" />
      {/* Arching lush green banana leaves (ដើមចេក) */}
      <path d="M-2 -18Q-3 -48 -1 -78" stroke="#6f943e" strokeWidth="5.5" fill="none" />
      <Shaded d="M-1 -72Q-26 -90 -44 -76Q-24 -64 -2 -62Z" fill="#5e8d41" light="fall" />
      <Shaded d="M-1 -76Q-22 -106 -38 -102Q-20 -82 -1 -68Z" fill="#73a44f" light="fall" />
      <Shaded d="M0 -76Q18 -106 34 -98Q18 -80 0 -68Z" fill="#6b9c4a" light="fall" />
      <Shaded d="M0 -70Q24 -84 38 -66Q20 -58 0 -62Z" fill="#58853c" light="fall" />
      <path d="M-2 -68Q-22 -76 -38 -75M-2 -72Q-18 -90 -32 -98M0 -72Q16 -90 28 -94M0 -66Q18 -72 32 -66" stroke="#b0d27a" strokeWidth=".8" fill="none" />
      {/* Crimson & gold silk prosperity ribbon tying banana & sugarcane together */}
      <path d="M-9 -46H9V-41H-9Z" fill="#c84038" />
      <path d="M-9 -43.5H9" stroke="#f5d788" strokeWidth="1" />
      <path d="M-3 -41L-11 -30M3 -41L10 -29" stroke="#c84038" strokeWidth="2.4" />
      <path d="M-3 -41L-11 -30M3 -41L10 -29" stroke="#f5d788" strokeWidth=".7" />
    </g>
  );
}

/** Traditional Cambodian fluttering ceremonial silk banner (ទង់ជ្វាលា). */
function CeremonialBanner({ x, h = 178, fill, delay = 0 }: { x: number; h?: number; fill: string; delay?: number }) {
  return (
    <g transform={`translate(${x} 0)`} stroke={LINE} strokeWidth=".75" strokeLinejoin="round">
      <path d={`M-1.2 0V${-h}H1.2V0Z`} fill="url(#tx-gold)" strokeWidth=".5" />
      <path d={`M0 ${-h - 10}L-2.5 ${-h}H2.5Z`} fill="url(#tx-gold)" />
      <g className="lantern" style={{ animationDelay: `${-delay}s`, transformOrigin: `0px ${-h + 8}px` }}>
        <Shaded d={`M1 ${-h + 8}Q14 ${-h + 6} 24 ${-h + 15}Q18 ${-h + 36} 22 ${-h + 56}Q13 ${-h + 68} 10 ${-h + 76}Q6 ${-h + 64} 1 ${-h + 54}Z`} fill={fill} weave="brocade" light="fall" />
        <path d={`M1 ${-h + 8}Q14 ${-h + 6} 24 ${-h + 15}Q18 ${-h + 36} 22 ${-h + 56}`} fill="none" stroke="#f3cf6e" strokeWidth="1.2" />
      </g>
    </g>
  );
}

/** A guest in traditional Cambodian ceremonial dress, about 100 units tall and standing on y = 0. */
function Person({
  x,
  look = 0,
  woman = false,
  top,
  skirt,
  carry = "none",
  delay = 0,
  greet = false,
  sash = "#fff3cd",
}: PersonProps) {
  const skin = SKIN[look % 3];
  const isHolding = carry !== "none";
  const arms = greet
    ? "M-11 -67L-12.4 -56L-1.4 -63.5M11 -67L12.4 -56L1.4 -63.5"
    : carry === "drum"
      ? "M-11 -67L-13 -55L-5 -52M11 -67L14 -58L5 -54"
      : !isHolding
        ? "M-11 -68Q-17 -57 -13 -45M11 -68Q17 -57 13 -45"
        : "M-11 -67L-13 -56L-6 -53M11 -67L13 -56L6 -53";
  const sleeves =
    greet || isHolding
      ? "M-11 -67.5L-12.6 -58M11 -67.5L12.6 -58"
      : "M-11 -68Q-15 -61 -15 -55M11 -68Q15 -61 15 -55";

  return (
    <g transform={`translate(${x} 0)`} stroke={LINE} strokeWidth=".75" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="2" cy="1" rx="19" ry="3.6" fill={LINE} opacity=".16" stroke="none" />
      <ellipse cx="1" cy=".6" rx="13" ry="2.2" fill={LINE} opacity=".22" stroke="none" />
      <g className="walker" style={{ animationDelay: `${-delay}s` }}>
        <path d="M-6 -3L-9 1H-2V-4ZM5 -4V1H12L8 -3Z" fill="url(#tx-gold)" />
        {woman ? (
          <>
            {/* Traditional Sampot Hol / Phamuong with woven gold Khmer Kbach hem */}
            <Shaded d="M-11 -48Q-13 -38 -12.6 -26L-14 -3Q0 2 14 -3L12.6 -26Q13 -38 11 -48Z" fill={skirt} weave="brocade" />
            <path d="M-7 -44Q-9 -24 -8 -5M8 -44Q10 -24 9.4 -5M-2.6 -46Q-4 -24 -3 -3" stroke="#2a1430" strokeWidth="1.1" opacity=".22" fill="none" />
            <Shaded d="M-13.4 -12.5Q0 -7.5 13.4 -12.5L14 -3Q0 2 -14 -3Z" fill="#e6b550" light="fall" />
            <path d="M-12.6 -6.6l2.5 -3.6 2.6 4.4 2.6 -3.8 2.5 4 2.5 -3.8 2.6 4 2.5 -4.2 2.6 3.6 2.4 -4" stroke="#8c4a1c" strokeWidth=".82" fill="none" />
            <Shaded d="M1 -47Q-1.6 -26 .6 -4L6.4 -4.6Q4 -26 6 -47Z" fill={skirt} weave="brocade" />
            <path d="M2.6 -46Q.6 -26 2.4 -4.4M4.4 -46Q2.4 -26 4.4 -4.6" stroke="#f1cb74" strokeWidth=".9" fill="none" />
            {/* Gold Khsae Kravat waist belt with royal diamond clasp */}
            <path d="M-11.3 -48.6H11.3V-44.6H-11.3Z" fill="url(#tx-gold)" />
            <path d="M-9 -46.6H9" stroke="#8c5a16" strokeWidth=".9" strokeDasharray="0 2.5" />
            <path d="M0 -49.2L3.2 -46.6L0 -44L-3.2 -46.6Z" fill="#fff2bf" stroke="#8c5a16" strokeWidth=".55" />
          </>
        ) : (
          <>
            {/* Ivory silk stockings & traditional Sampot Chong Kben */}
            <Shaded d="M-9 -24L-7.6 -3H-2.4L-2 -24ZM9 -24L7.6 -3H2.4L2 -24Z" fill="#fffaf0" />
            <path d="M-7.6 -9q2.4 1.2 5 0M2.6 -9q2.4 1.2 5 0" stroke="#b9a98c" strokeWidth=".6" fill="none" />
            <Shaded d="M-11 -46H11Q14.6 -34 12 -22Q8 -17 2 -20L0 -30L-2 -20Q-8 -17 -12 -22Q-14.6 -34 -11 -46Z" fill={skirt} weave="brocade" />
            <path d="M-8 -41Q-11 -31 -8.6 -21M8 -41Q11 -31 8.6 -21M-4 -40Q-5.6 -30 -4.6 -21M4 -40Q5.6 -30 4.6 -21" stroke="#2a1430" strokeWidth="1" opacity=".25" fill="none" />
            <path d="M-12.2 -23.4Q-8 -18.6 -2.2 -21.4M12.2 -23.4Q8 -18.6 2.2 -21.4" stroke="#f1cb74" strokeWidth="1.6" fill="none" />
            <Shaded d="M-2.4 -43H2.4Q3.6 -33 0 -26Q-3.6 -33 -2.4 -43Z" fill={skirt} weave="brocade" />
            <path d="M-11.4 -47H11.4V-42.6H-11.4Z" fill="url(#tx-gold)" />
            <path d="M0 -47.8L3.4 -44.8L0 -41.8L-3.4 -44.8Z" fill="#fff0b8" stroke="#8c5a16" strokeWidth=".55" />
          </>
        )}

        {/* Neck */}
        <path d="M-4 -80H4V-70H-4Z" fill={skin} />
        <path d="M-4 -79Q0 -74.6 4 -79V-76Q0 -72.4 -4 -76Z" fill="#6b2f18" opacity=".3" stroke="none" />

        {/* Torso: Lace Av Pak (woman) or High-Collar Av Thom (man) */}
        <Shaded d="M-12.4 -68Q-11 -72 -4.6 -73Q0 -70.6 4.6 -73Q11 -72 12.4 -68L10.6 -56L11 -46H-11L-10.6 -56Z" fill={top} weave={woman ? "lace" : undefined} />
        <path d="M-9.6 -52Q-5 -50 -2 -52.6M9.6 -56Q6.4 -53.4 3 -54" stroke="#3b1f3a" strokeWidth=".7" opacity=".3" fill="none" />
        {woman ? (
          <>
            {/* Diagonal brocade Khmer Sbai sash with golden brooch pin (ម្ជុលខ្ទាស់មាស) */}
            <Shaded d="M-11.6 -70.6Q2 -62 11 -48.4L5.6 -46Q-4 -58 -12.4 -62.6Z" fill={sash} weave="brocade" />
            <path d="M-11.8 -68.4Q1 -60 9.6 -47.6M-12 -65.4Q-1 -58 7.4 -46.6" stroke="#d3a24a" strokeWidth=".75" fill="none" />
            <circle cx="-9.4" cy="-67.4" r="1.7" fill="#fff2bf" stroke="#a56f1f" strokeWidth=".55" />
            {/* Khmer Sorang Kor golden filigree collar necklace */}
            <path d="M-6.4 -72.6Q0 -65.2 6.4 -72.6" stroke="#d99f35" strokeWidth="2.4" fill="none" />
            <path d="M-5.6 -71.5Q0 -65.2 5.6 -71.5" stroke="#fff2bf" strokeWidth="1" strokeDasharray="0 1.65" fill="none" />
            <circle cy="-66.8" r="1.15" fill="#fff3c2" stroke="#8c5a16" strokeWidth=".4" />
          </>
        ) : (
          <>
            <path d="M0 -71V-47.6" stroke="#b98a2e" strokeWidth=".85" fill="none" />
            {[-68, -63, -58, -53].map((y) => <circle key={y} cy={y} r="1.15" fill="#f3cf6e" strokeWidth=".4" />)}
            <path d="M-4.6 -73.6Q0 -70.8 4.6 -73.6L4.3 -76.8Q0 -74 -4.3 -76.8Z" fill={top} />
            <path d="M-4.4 -76.2Q0 -73.5 4.4 -76.2" stroke="#d9a441" strokeWidth=".75" fill="none" />
            <path d="M4.2 -64.5H7.6L6.8 -66.8L5 -66.5Z" fill="#fff8dc" stroke="#b98a2e" strokeWidth=".45" />
          </>
        )}

        {/* Head, chignon hair bun, golden crown hairpin & hanging jasmine flower chain */}
        {woman && (
          <>
            <circle cy="-100.5" r="5.2" fill="#241a15" />
            <path d="M-3.4 -102.2Q-1 -104.8 2.4 -103.8" stroke="#8a6a58" strokeWidth=".8" fill="none" />
          </>
        )}
        <circle cx="-9" cy="-85.4" r="1.7" fill={skin} />
        <circle cx="9" cy="-85.4" r="1.7" fill={skin} />
        <path d="M-8.8 -88Q-9 -96 0 -96Q9 -96 8.8 -88Q8.8 -80.6 3.4 -77.6Q0 -76 -3.4 -77.6Q-8.8 -80.6 -8.8 -88Z" fill={skin} />
        <path d="M-8.8 -88Q-9 -96 0 -96Q9 -96 8.8 -88Q8.8 -80.6 3.4 -77.6Q0 -76 -3.4 -77.6Q-8.8 -80.6 -8.8 -88Z" fill="url(#tx-face)" stroke="none" />
        <circle cx="-5" cy="-82.6" r="2" fill="#d9583f" opacity=".26" stroke="none" />
        <circle cx="5" cy="-82.6" r="2" fill="#d9583f" opacity=".26" stroke="none" />
        <path
          d={woman
            ? "M-9.4 -84Q-11.4 -98 0 -98.4Q11.4 -98 9.4 -84Q8 -91.6 0 -93.6Q-8 -91.6 -9.4 -84Z"
            : "M-9.4 -86Q-10.6 -98 1 -98Q10.6 -97 9.4 -86Q8.4 -91.4 3 -92Q-5 -90.6 -7.4 -92Q-9 -90 -9.4 -86Z"}
          fill="#241a15"
        />
        <path d="M-7 -93Q-4 -96.6 .6 -96.6M-6 -91.6Q-3.6 -94.6 -.6 -95M4 -96Q7 -94.6 8 -91" stroke="#8a6a58" strokeWidth=".6" opacity=".8" fill="none" />
        {woman && (
          <>
            {/* Golden Khmer hair crest & cascading jasmine blossom tassel (ផ្កាម្លិះ) */}
            <path d="M-5.8 -98.2Q0 -102 5.8 -98.2" stroke="#d99f35" strokeWidth="2.3" fill="none" />
            <path d="M-5.2 -98.8Q0 -102.2 5.2 -98.8" stroke="#fff0b8" strokeWidth=".85" strokeDasharray="0 1.8" fill="none" />
            <path d="M0 -102.2L1.5 -105.4L0 -104.2L-1.5 -105.4Z" fill="#f3cf6e" stroke="#8c5a16" strokeWidth=".4" />
            {[[7.2, -96.6], [9, -94], [6.6, -93.6], [9.4, -90.8], [9.8, -87.8]].map(([cx, cy], idx) => (
              <circle key={`${cx},${cy}`} cx={cx} cy={cy} r={idx < 3 ? 1.5 : 1.15} fill="#fffaf0" stroke="#7a9a4e" strokeWidth=".28" />
            ))}
            <path d="M-9.2 -83.4v2.6M9.2 -83.4v2.6" stroke="#d99f35" strokeWidth="1.6" />
            <circle cx="-9.2" cy="-80.2" r=".95" fill="#fff0b8" stroke="#8c5a16" strokeWidth=".35" />
            <circle cx="9.2" cy="-80.2" r=".95" fill="#fff0b8" stroke="#8c5a16" strokeWidth=".35" />
          </>
        )}
        <path d="M-5.6 -88.6q1.7 -1.3 3.3 -.3M2.3 -88.9q1.7 -1 3.3 .3" stroke="#241a15" strokeWidth=".8" fill="none" />
        <path d="M-5.2 -85.8q1.5 1.4 3 .1M2.2 -85.7q1.5 1.3 3 -.1" stroke="#241a15" strokeWidth=".95" fill="none" />
        <path d="M.2 -85.4Q1.2 -83.4 .3 -82.8L-.7 -82.7" stroke="#8a4a2c" strokeWidth=".6" fill="none" />
        <path d="M-2.1 -80.6Q0 -81.3 2.1 -80.6Q0 -78.7 -2.1 -80.6Z" fill={woman ? "#b8443f" : "#a8614c"} stroke="none" />
        <path d="M-2.4 -80.7Q0 -79.5 2.4 -80.7" stroke="#6e2a22" strokeWidth=".5" fill="none" />

        {/* Arms & sleeves with gold cuff trim */}
        <path d={arms} stroke={LINE} strokeWidth="5.2" fill="none" />
        <path d={arms} stroke={skin} strokeWidth="4" fill="none" />
        <path d={sleeves} stroke={LINE} strokeWidth="7" fill="none" />
        <path d={sleeves} stroke={top} strokeWidth="5.8" fill="none" />
        <path d={sleeves} stroke="#fff" strokeWidth="1.6" opacity=".28" fill="none" transform="translate(-1 0)" />
        {greet ? (
          <>
            <path d="M-2.6 -62Q-3 -70 0 -75V-61ZM2.6 -62Q3 -70 0 -75V-61Z" fill={skin} />
            <path d="M-4.6 -61.2l2.4 -1.8M4.6 -61.2l-2.4 -1.8" stroke="#e6b550" strokeWidth="1.8" />
          </>
        ) : carry === "drum" ? (
          /* Traditional Cambodian Pleng Kar Skor Dai goblet drum (ស្គរដៃភ្លេងការ) */
          <g transform="translate(0 -52)">
            <path d="M-13 -4Q-4 -1 6 -3L11 -1Q13 3 10 6L4 5Q-4 4 -13 6Q-15 1 -13 -4Z" fill="#9c5429" />
            <path d="M-13 -4Q-4 -1 6 -3L11 -1Q13 3 10 6L4 5Q-4 4 -13 6Q-15 1 -13 -4Z" fill="url(#tx-round)" stroke="none" />
            <ellipse cx="10.8" cy="2.5" rx="2.4" ry="4" fill="#fff2cf" stroke="#8a5a20" strokeWidth=".7" />
            <path d="M-9 -3V5M-4 -2V4.5M1 -2.5V5M6 -2V5.2" stroke="#f3cf6e" strokeWidth=".75" />
            <path d="M-7 -6Q0 -15 8 -7" fill="none" stroke="#c84038" strokeWidth="1.2" />
            {/* Musical note shimmer */}
            <path d="M16 -12V-20L21 -22V-15" fill="none" stroke="#b9852e" strokeWidth="1.1" />
            <circle cx="14.6" cy="-12" r="1.5" fill="#e9b94f" stroke="none" />
            <circle cx="19.6" cy="-15" r="1.5" fill="#e9b94f" stroke="none" />
          </g>
        ) : isHolding && (
          <>
            {carry === "baisey" && (
              <>
                {/* Tiered folded green banana-leaf Baisey / Sladok offering (បាយសី/ស្លាដក់) */}
                <Shaded d="M-11 -56.5Q-9.5 -65 0 -68.5Q9.5 -65 11 -56.5Z" fill="#5e8d41" light="round" />
                <Shaded d="M-8 -66.5Q-6.5 -74 0 -77.5Q6.5 -74 8 -66.5Z" fill="#6b9c4a" light="round" />
                <Shaded d="M-5 -75.5Q-3.8 -82 0 -86.5Q3.8 -82 5 -75.5Z" fill="#78ac54" light="round" />
                <path d="M-9.5 -57H9.5M-6.8 -66.8H6.8M-4.2 -75.8H4.2" stroke="#fff8e0" strokeWidth="1.9" strokeDasharray="0 2.4" />
                <path d="M0 -86.5V-92.5" stroke="#e9b94f" strokeWidth="1.4" />
                <path d="M0 -95Q-2.2 -91.5 0 -89Q2.2 -91.5 0 -95Z" fill="#fff2b5" stroke="#d48926" strokeWidth=".55" />
              </>
            )}
            {carry === "fruit" && (
              <>
                <path d="M-11.5 -57Q-15.5 -61 -12 -64.5Q-9 -61 -8 -57ZM11.5 -57Q15.5 -61 12 -64.5Q9 -61 8 -57Z" fill="#6f9a4e" />
                {([[-7.4, -60, "#e07a3c"], [0, -60.6, "#e9b23f"], [7.4, -60, "#8aa84f"], [-3.8, -66, "#c9443c"], [3.8, -66, "#e9b23f"], [0, -71.6, "#e07a3c"]] as const).map(([cx, cy, fill]) => (
                  <Fruit key={`${cx},${cy}`} x={cx} y={cy} fill={fill} />
                ))}
                <path d="M0 -75.2Q.4 -77.2 1.6 -77.8" strokeWidth="1" fill="none" />
                <path d="M1 -76.8Q4 -80.2 7 -77.8Q4 -75.6 1 -76.8Z" fill="#6f9a4e" strokeWidth=".5" />
              </>
            )}
            {carry === "flowers" && (
              <>
                <Shaded d="M-12 -56Q-9 -72 0 -81Q9 -72 12 -56Z" fill="#6f9a4e" light="ball" />
                {[[-8, -59], [-2.8, -58.4], [2.8, -58.4], [8, -59], [-5.6, -64], [0, -63.6], [5.6, -64], [-3, -69], [3, -69], [0, -74]].map(([cx, cy], i) => (
                  <g key={`${cx},${cy}`} transform={`translate(${cx} ${cy})`} stroke="none">
                    {[0, 72, 144, 216, 288].map((r) => (
                      <ellipse key={r} transform={`rotate(${r})`} cy="-1.8" rx="1.5" ry="2" fill={["#cdbcf0", "#fff8ea", "#f2b8c9", "#a9daf3"][i % 4]} />
                    ))}
                    <circle r=".85" fill="#e9b23f" />
                  </g>
                ))}
              </>
            )}
            {carry === "box" && (
              <>
                {/* Royal crimson & gold lacquer Khmer betel/dowry chest with pagoda lid */}
                <Shaded d="M-10.5 -56V-66H10.5V-56Z" fill="#b93a35" weave="brocade" light="fall" />
                <Shaded d="M-11.5 -66L-8 -72H8L11.5 -66Z" fill="#cf4a41" light="round" />
                <path d="M-1.6 -56V-72H1.6V-56Z" fill="url(#tx-gold)" strokeWidth=".5" />
                <path d="M-9.8 -66H9.8" stroke="#f5d788" strokeWidth="1" />
                <path d="M0 -72L-3.2 -75.5L0 -79L3.2 -75.5Z" fill="url(#tx-gold)" />
              </>
            )}
            {/* Chased Khmer gilded Phan pedestal tray (ជើងពានមាស) */}
            <path d="M-14.5 -56.6H14.5L10 -50.8H-10Z" fill="url(#tx-gold)" />
            <path d="M-5 -50.8H5L7.4 -46.8H-7.4Z" fill="url(#tx-gold)" />
            <path d="M-12.8 -55.1H12.8" stroke="#fff5cc" strokeWidth="1.05" strokeDasharray="0 2.2" />
            <path d="M-9.6 -52.5H9.6" stroke="#8c5a16" strokeWidth=".65" />
            <ellipse cx="-8" cy="-51.6" rx="3" ry="1.8" fill={skin} />
            <ellipse cx="8" cy="-51.6" rx="3" ry="1.8" fill={skin} />
          </>
        )}
      </g>
    </g>
  );
}

/** Traditional multi-tiered Cambodian royal ceremonial parasol (ឆ័ត្ររួត). */
function Parasol({ x, h = 158, tiers = 3, delay = 0 }: { x: number; h?: number; tiers?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} 0)`} stroke={LINE} strokeWidth=".8" strokeLinejoin="round">
      <g className="walker" style={{ animationDelay: `${-delay}s` }}>
        <path d={`M-1.5 -40V${-h}H1.5V-40Z`} fill="url(#tx-gold)" strokeWidth=".5" />
        {Array.from({ length: tiers }, (_, i) => {
          const w = 36 - i * 8.5, y = -h + 36 - i * 17.5;
          return (
            <g key={i}>
              <Shaded
                d={`M${-w} ${y}Q${-w * 0.7} ${y - 15.5} 0 ${y - 17.5}Q${w * 0.7} ${y - 15.5} ${w} ${y}Z`}
                fill={i % 2 ? "#fff4d2" : "#f1c766"}
                weave={i % 2 ? "lace" : "brocade"}
              />
              {[-0.72, -0.4, -0.12, 0.12, 0.4, 0.72].map((k) => (
                <path key={k} d={`M${w * k * 0.2} ${y - 17}Q${w * k * 0.9} ${y - 13} ${w * k} ${y}`} stroke="#b9852e" strokeWidth=".6" fill="none" />
              ))}
              <Shaded d={`M${-w} ${y}${`q${w / 8} 8 ${w / 4} 0`.repeat(8)}`} fill="#fff8e4" light="fall" />
              <path d={`M${-w} ${y}H${w}`} stroke="#d99f35" strokeWidth="1.9" />
              {Array.from({ length: 8 }, (_, k) => {
                const tx = -w + (w / 4) * (k + 0.5);
                return (
                  <g key={k}>
                    <path d={`M${tx} ${y + 3.8}v4`} stroke="#c8473d" strokeWidth="1" strokeLinecap="round" />
                    <circle cx={tx} cy={y + 8.4} r=".95" fill="#f6cf74" stroke="none" />
                  </g>
                );
              })}
            </g>
          );
        })}
        <path d={`M0 ${-h - 17}L-3.2 ${-h}H3.2Z`} fill="url(#tx-gold)" />
        <circle cy={-h - 1} r="2.8" fill="#fff0b8" stroke="#a56f1f" strokeWidth=".6" />
      </g>
    </g>
  );
}

/** Traditional Cambodian jasmine & Phka Chan ceremonial garland with hanging drops (កម្រងផ្កាម្លិះ). */
function Garland({ from, to, y, dip }: { from: number; to: number; y: number; dip: number }) {
  const count = 11;
  return (
    <g>
      <path d={`M${from} ${y}Q${(from + to) / 2} ${y + dip * 2} ${to} ${y}`} fill="none" stroke="#6f9a4e" strokeWidth="3.2" />
      {Array.from({ length: count }, (_, i) => {
        const t = i / (count - 1);
        const px = from + (to - from) * t;
        const py = y + 4 * dip * t * (1 - t);
        return (
          <g key={i} transform={`translate(${px} ${py})`} stroke={LINE} strokeWidth=".4">
            {/* Hanging jasmine drop tassel on alternating blooms */}
            {i > 0 && i < count - 1 && i % 2 === 1 && (
              <g stroke="none">
                <path d="M0 2V11" stroke="#fff8e4" strokeWidth="1.5" strokeDasharray="0 2.4" strokeLinecap="round" />
                <circle cy="12.6" r="1.6" fill="#f3c14b" />
              </g>
            )}
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} transform={`rotate(${a})`} cy="-2.6" rx="1.9" ry="2.6" fill={["#fff8dc", "#cdbcf0", "#a9daf3", "#f6cf74"][i % 4]} />
            ))}
            <circle r="1.3" fill="#e0a03a" />
          </g>
        );
      })}
    </g>
  );
}

function Arrival() {
  return (
    <>
      <g stroke={LINE} strokeWidth="1.2" strokeLinejoin="round">
        {/* Sculpted Khmer pavilion columns with lotus capitals */}
        <Shaded d="M168 0V-150H177V0ZM423 0V-150H432V0ZM232 0V-142H239V0ZM361 0V-142H368V0Z" fill="#e6b550" weave="wood" />
        <path d="M165 -12H180V0H165ZM420 -12H435V0H420ZM164 -148H181V-138H164ZM419 -148H436V-138H419ZM229 -8H242V0H229ZM358 -8H371V0H358Z" fill="url(#tx-gold)" />
        {/* Pleated pastel lavender silk ceremony curtains with gold tie-backs */}
        <Shaded d="M176 -146Q160 -70 178 -6H196Q186 -80 232 -142ZM424 -146Q440 -70 422 -6H404Q414 -80 368 -142Z" fill="#cdbcf0" light="fall" />
        <path d="M184 -136Q171 -70 183 -8M194 -138Q176 -76 188 -8M206 -140Q182 -84 192 -8M416 -136Q429 -70 417 -8M406 -138Q424 -76 412 -8M394 -140Q418 -84 408 -8" stroke="#6f56a3" strokeWidth=".9" opacity=".6" fill="none" />
        <path d="M189 -138Q173 -74 185 -8M200 -140Q179 -80 190 -8M411 -138Q427 -74 415 -8M400 -140Q421 -80 410 -8" stroke="#fff" strokeWidth="1.2" opacity=".45" fill="none" />
        <path d="M170 -62Q180 -57 190 -63M430 -62Q420 -57 410 -63" stroke="#e6b550" strokeWidth="3.4" fill="none" />
        {/* Three-tiered traditional Khmer clay-tile pavilion roof (រោងពិធីប្រពៃណី) */}
        <Shaded d="M146 -146L190 -190H410L454 -146Z" fill="#b8573f" weave="tiles" light="fall" />
        <Shaded d="M206 -190L240 -224H360L394 -190Z" fill="#c9654a" weave="tiles" light="fall" />
        <Shaded d="M252 -224L300 -284L348 -224Z" fill="#d67853" weave="tiles" light="round" />
        {/* Richly carved golden Khmer pediment (ហោជាងក្បាច់ភ្ញីទេស) */}
        <path d="M268 -226L300 -268L332 -226Z" fill="url(#tx-gold)" />
        <path d="M278 -229L300 -258L322 -229Z" fill="#9c3d2d" />
        <path d="M300 -252Q292 -243 300 -232Q308 -243 300 -252ZM290 -232Q286 -240 294 -241Q296 -235 290 -232ZM310 -232Q314 -240 306 -241Q304 -235 310 -232Z" fill="#fff2be" strokeWidth=".6" />
        <path d="M284 -231Q289 -244 298 -248M316 -231Q311 -244 302 -248" stroke="#f5d788" strokeWidth=".8" fill="none" />
        {/* Golden roof ridge trims & sweeping upturned Khmer Chofa / Naga tails (ជហ្វា និង កន្ទុយនាគ) */}
        <path d="M146 -146L190 -190M454 -146L410 -190M206 -190L240 -224M394 -190L360 -224M252 -224L300 -284L348 -224M190 -190H410M240 -224H360" stroke="#e6b550" strokeWidth="2.6" fill="none" />
        <path d="M300 -284Q296 -295 303 -302M146 -146Q129 -150 128 -169M454 -146Q471 -150 472 -169M206 -190Q193 -193 192 -208M394 -190Q407 -193 408 -208" fill="none" stroke="#8c5a16" strokeWidth="5" strokeLinecap="round" />
        <path d="M300 -284Q296 -295 303 -302M146 -146Q129 -150 128 -169M454 -146Q471 -150 472 -169M206 -190Q193 -193 192 -208M394 -190Q407 -193 408 -208" fill="none" stroke="#f3cf6e" strokeWidth="3.1" strokeLinecap="round" />
        {/* Scalloped cream & gold ceremonial valence */}
        <Shaded d={`M150 -146${"q12.5 15 25 0".repeat(12)}Z`} fill="#fff3cd" light="fall" />
        <path d={`M150 -146H450M156 -143${"q6.5 7 13 0t12 0".repeat(12)}`} stroke="#d99f35" strokeWidth="1" fill="none" />
        {/* Carved timber floor deck & royal crimson carpet runner */}
        <Shaded d="M144 0H456V9H144Z" fill="#a97842" weave="wood" light="fall" />
        <path d="M250 0H350L358 9H242Z" fill="#b93a35" />
        <path d="M254 2H346M248 6.5H352" stroke="#f3cf6e" strokeWidth="1.1" />
      </g>

      {/* Authentic Khmer ceremonial banana trees & sugarcane stalks (ដើមចេក ដើមអំពៅ) flanking the entrance */}
      <CeremonialFlora x={152} />
      <CeremonialFlora x={448} flip />

      {/* Twin gilded Baisey / Sladok blessing stands flanking the hosts */}
      <BaiseyStand x={212} y={0} scale={0.92} />
      <BaiseyStand x={388} y={0} scale={0.92} />

      <Garland from={176} to={300} y={-134} dip={11} />
      <Garland from={300} to={424} y={-134} dip={11} />

      {/* Hosts greeting guests with Sampeah & arriving guests bearing Khmer offerings */}
      <Person x={264} woman top="#cdbcf0" skirt="#7d62b8" sash="#fff4cf" greet look={1} />
      <Person x={336} top="#fff3cd" skirt="#3c7cab" greet look={0} delay={0.6} />
      <Person x={58} top="#a9daf3" skirt="#39506e" carry="baisey" look={2} delay={0.2} />
      <Person x={102} woman top="#fff3cd" skirt="#c8473d" carry="flowers" look={1} delay={0.8} />
      <Person x={498} woman top="#cfdd92" skirt="#547f3d" carry="box" look={2} delay={0.4} />
      <Person x={542} top="#fff8ea" skirt="#7d62b8" carry="fruit" look={0} delay={1} />
    </>
  );
}

function Procession() {
  return (
    <>
      {/* Fluttering Cambodian ceremonial banners (ទង់ជ្វាលា) & royal tiered Chhat parasols (ឆ័ត្ររួត) */}
      <CeremonialBanner x={122} h={168} fill="#cdbcf0" delay={0.2} />
      <CeremonialBanner x={478} h={168} fill="#a9daf3" delay={0.9} />
      <Parasol x={256} h={182} delay={0.3} />
      <Parasol x={346} h={182} delay={0.6} />

      {/* Pleng Kar goblet-drum musician leading the Hae Chomnoun procession */}
      <Person x={34} top="#f1c766" skirt="#8b362f" carry="drum" look={0} />
      <Person x={86} woman top="#cfdd92" skirt="#547f3d" carry="baisey" look={1} delay={0.3} />
      <Person x={138} top="#a9daf3" skirt="#3c7cab" carry="fruit" look={2} delay={0.6} />
      <Person x={192} woman top="#fff3cd" skirt="#d59b3e" carry="flowers" look={0} delay={0.9} />

      {/* Groom & honored elder sheltered beneath the royal parasols */}
      <Person x={274} top="#fff4cf" skirt="#7d62b8" greet look={1} delay={0.2} />
      <Person x={328} woman top="#cdbcf0" skirt="#c8473d" sash="#f6cf74" carry="baisey" look={2} delay={0.5} />

      {/* Gift bearers carrying red-gold betel chests, auspicious fruit & lotus trays */}
      <Person x={408} woman top="#a9daf3" skirt="#3c7cab" carry="fruit" look={1} delay={0.8} />
      <Person x={460} top="#fff3cd" skirt="#c8473d" carry="box" look={0} delay={0.1} />
      <Person x={512} woman top="#cdbcf0" skirt="#7d62b8" carry="baisey" look={2} delay={0.4} />
      <Person x={564} top="#cfdd92" skirt="#547f3d" carry="flowers" look={1} delay={0.7} />
    </>
  );
}

function Banquet() {
  const chair = (cx: number, tint: string) => (
    <g key={cx} transform={`translate(${cx} 0)`} stroke={LINE} strokeWidth=".85" strokeLinejoin="round">
      <path d="M-10 -34Q-10 -46 0 -46Q10 -46 10 -34V-12H-10Z" fill="#fffaf0" />
      <path d="M-10 -34Q-10 -46 0 -46Q10 -46 10 -34V-12H-10Z" fill="url(#tx-round)" stroke="none" opacity=".45" />
      <path d="M-10 -28H10V-22H-10Z" fill={tint} />
      <path d="M-4 -25L0 -29L4 -25L0 -21Z" fill="url(#tx-gold)" strokeWidth=".55" />
    </g>
  );

  const table = (x: number, tint: string) => (
    <g key={x} transform={`translate(${x} 0)`} stroke={LINE} strokeWidth="1.05" strokeLinejoin="round">
      <ellipse cx="0" cy="2" rx="86" ry="7.5" fill={LINE} opacity=".18" stroke="none" />
      {chair(-76, tint)}
      {chair(76, tint)}
      {/* Pleated silk banquet tablecloth with gold embroidered Khmer hem */}
      <Shaded d="M-66 -46Q-72 -20 -75 0Q-60 7 -50 4Q-36 11 -24 7Q-10 12 0 8Q12 12 24 7Q36 11 50 4Q60 7 75 0Q72 -20 66 -46Z" fill={tint} weave="brocade" />
      <path d="M-50 -41Q-57 -18 -56 4M-28 -37Q-31 -14 -30 8M-6 -36Q-7 -12 -6 9M18 -36Q21 -12 20 8M40 -39Q46 -16 44 5M58 -43Q64 -20 65 2" stroke="#59458a" strokeWidth="1.5" opacity=".24" fill="none" />
      <path d="M-44 -40Q-50 -18 -49 4M-22 -37Q-24 -14 -23 7M0 -36V8M24 -37Q27 -14 27 7M47 -40Q53 -18 52 3" stroke="#fff" strokeWidth="1.6" opacity=".48" fill="none" />
      <path d="M-73.4 -6Q-60 1 -50 -2Q-36 5 -24 1Q-10 6 0 2Q12 6 24 1Q36 5 50 -2Q60 1 73.4 -6" stroke="#d99f35" strokeWidth="1.8" fill="none" />
      <ellipse cx="0" cy="-46" rx="66" ry="12" fill="#fffaf0" />
      <ellipse cx="0" cy="-46" rx="66" ry="12" fill="url(#tx-round)" stroke="none" opacity=".55" />
      <ellipse cx="0" cy="-46" rx="61" ry="10.4" fill="none" stroke="#e6c98a" strokeWidth=".8" />

      {/* Left dish: Traditional Khmer Amok in folded banana-leaf cup (អាម៉ុកស្លឹកចេក) */}
      <ellipse cx="-34" cy="-48" rx="17" ry="4.8" fill="#fff" />
      <path d="M-45 -50L-42 -58H-26L-23 -50Q-34 -46 -45 -50Z" fill="#5e8d41" />
      <ellipse cx="-34" cy="-58" rx="8.5" ry="2.8" fill="#e89a38" />
      <path d="M-38 -58Q-34 -60 -30 -58" stroke="#fff9e2" strokeWidth="1.3" fill="none" />
      <circle cx="-33.5" cy="-58.4" r="1" fill="#c84038" stroke="none" />

      {/* Right dish: Golden Cambodian ceremonial platter with fresh herbs */}
      <ellipse cx="34" cy="-48" rx="18" ry="5" fill="#fff" />
      <ellipse cx="34" cy="-48.6" rx="14.4" ry="3.6" fill="#e6b550" />
      <Shaded d="M21 -49Q26 -61 34 -57Q43 -63 47 -49Q34 -45.6 21 -49Z" fill="#c4622f" light="ball" />
      <path d="M27 -54l3 4M33 -55l3 5M39 -55l2.4 4" stroke="#7a3314" strokeWidth=".9" />
      <path d="M24 -49.6q3 -4 6 0M40 -49.4q3 -4 6 0" stroke="#547f3d" strokeWidth="1.8" fill="none" />

      {/* Center: Steaming crimson-and-gold Khmer Samlor soup pot (ឆ្នាំងសម្ល) + lotus vase */}
      <Shaded d="M-13 -50Q-13 -41 0 -41T13 -50Z" fill="#b93a35" />
      <path d="M-11.4 -45Q0 -41 11.4 -45" stroke="#f3cf6e" strokeWidth="1.1" fill="none" />
      <ellipse cx="0" cy="-50" rx="13" ry="3.6" fill="#e9a23c" />
      <ellipse cx="-2" cy="-50.4" rx="8" ry="1.6" fill="#ffd98a" stroke="none" />
      <path d="M-7 -51l4 -2.4 4 2.4 5 -1.6" stroke="#547f3d" strokeWidth="1.6" fill="none" />
      <circle cx="5" cy="-49.4" r="1.1" fill="#c9443c" strokeWidth=".3" />

      {/* Festively poured glasses */}
      {[-56, 56].map((gx) => (
        <g key={gx} strokeWidth=".6">
          <path d={`M${gx - 2.6} -59L${gx - 2} -46.6H${gx + 2}L${gx + 2.6} -59Z`} fill="#dff1f8" opacity=".88" />
          <path d={`M${gx - 2.3} -53.6L${gx - 2} -47H${gx + 2}L${gx + 2.3} -53.6Z`} fill="#e9a23c" stroke="none" />
        </g>
      ))}
      <g className="steam" fill="none" stroke="#fffdf4" strokeWidth="1.7" strokeLinecap="round">
        <path d="M-5 -56q-4 -6 0 -12t0 -12" />
        <path d="M1 -57q4 -7 0 -14t1 -13" />
        <path d="M7 -56q-4 -5 0 -10t0 -10" />
      </g>
    </g>
  );

  return (
    <>
      {/* Festive overhead Khmer jasmine floral swag + glowing Khmer star & silk lanterns (គោមផ្កាយ និង គោមសូត្រ) */}
      <Garland from={-10} to={300} y={-236} dip={18} />
      <Garland from={300} to={610} y={-236} dip={18} />
      {[42, 124, 206, 300, 394, 476, 558].map((x, i) => {
        const y = -236 + 34 * (1 - ((x - 300) / 320) ** 2);
        const isStar = i % 2 === 1;
        const color = ["#cdbcf0", "#fdf0b4", "#a9daf3", "#cfdd92"][i % 4];
        return (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g className="lantern" style={{ animationDelay: `${-i * 0.5}s` }} stroke={LINE} strokeWidth=".85">
              <path d="M0 0V10" />
              <ellipse cy="25" rx="24" ry="22" fill="#fff0b4" opacity=".28" stroke="none" />
              {isStar ? (
                /* Traditional Cambodian Khmer 5-point Star Lantern (គោមផ្កាយខ្មែរ) */
                <g transform="translate(0 25)">
                  <path
                    d="M0 -17L4.8 -5.5L17 -5.2L7.4 2.4L10.6 14.5L0 7.4L-10.6 14.5L-7.4 2.4L-17 -5.2L-4.8 -5.5Z"
                    fill={color}
                  />
                  <path
                    d="M0 -17L4.8 -5.5L17 -5.2L7.4 2.4L10.6 14.5L0 7.4L-10.6 14.5L-7.4 2.4L-17 -5.2L-4.8 -5.5Z"
                    fill="url(#tx-ball)"
                    stroke="none"
                  />
                  <path d="M0 -17V7.4M-17 -5.2L7.4 2.4M17 -5.2L-7.4 2.4" stroke="#b9852e" strokeWidth=".65" opacity=".7" />
                  <path d="M0 10V23M-3 12V20M3 12V20" stroke="#c84038" strokeWidth="1.4" strokeLinecap="round" />
                </g>
              ) : (
                <>
                  <ellipse cy="24" rx="16" ry="15" fill={color} />
                  <ellipse cy="24" rx="16" ry="15" fill="url(#tx-ball)" stroke="none" />
                  <path d="M-11 13.4Q-17 24 -11 34.6M-6 10.4Q-9 24 -6 37.6M0 9V39M6 10.4Q9 24 6 37.6M11 13.4Q17 24 11 34.6" fill="none" strokeWidth=".7" opacity=".5" />
                  <path d="M-6 9H6M-6 39H6M0 39V51M-3 40V48M3 40V48" stroke="#b9852e" strokeWidth="2" />
                </>
              )}
            </g>
          </g>
        );
      })}
      <g transform="translate(0 -14)">
        <Person x={176} woman top="#cfdd92" skirt="#547f3d" greet look={1} />
        <Person x={232} top="#a9daf3" skirt="#3c7cab" greet look={0} delay={0.5} />
        <Person x={368} woman top="#cdbcf0" skirt="#7d62b8" greet look={2} delay={0.3} />
        <Person x={424} top="#fff3cd" skirt="#c8473d" look={1} delay={0.9} />
        <Person x={56} top="#f1c766" skirt="#7d62b8" carry="fruit" look={2} delay={0.2} />
        <Person x={546} woman top="#fff3cd" skirt="#d59b3e" carry="flowers" look={0} delay={0.7} />
      </g>
      {table(116, "#e5dbf8")}
      {table(300, "#fff3cd")}
      {table(484, "#d7eefa")}
    </>
  );
}

export function EventArt({ scene }: { scene: "arrival" | "procession" | "banquet" }) {
  return (
    <svg className="event-art" viewBox="0 -320 600 336" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {scene === "arrival" ? <Arrival /> : scene === "procession" ? <Procession /> : <Banquet />}
    </svg>
  );
}

const point = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** One side of a lotus-bud Angkorian Prasat tower with authentic stepped cornices & antefix flares. */
function towerEdge(h: number, w: number, side: number, tiers = 9) {
  let d = "";
  for (let i = 0; i <= tiers; i++) {
    const t = i / tiers;
    const half = w * Math.sqrt(Math.max(0, 1 - t ** 1.85)) + 0.9;
    const y = -h * (0.2 + 0.72 * t);
    const flare = w * (0.14 - t * 0.045);
    d += `L${point(side * half, y)}L${point(side * (half + flare), y - h * 0.017)}L${point(side * half * 0.91, y - h * 0.036)}`;
  }
  return d;
}

/**
 * Architecturally detailed Angkor Wat lotus-bud Prasat tower (ប្រាង្គប្រាសាទអង្គរវត្ត):
 * carved horizontal shadow cornices, sunlit western rim, vertical sandstone lotus ribs,
 * recessed sanctuary doorway, and sharp lotus crown finial.
 */
function FarTower({
  x,
  baseY = 0,
  h,
  w,
  tiers = 9,
}: {
  x: number;
  baseY?: number;
  h: number;
  w: number;
  tiers?: number;
}) {
  const leftEdge = towerEdge(h, w, -1, tiers);
  const rightEdge = towerEdge(h, w, 1, tiers);
  const litEdge = towerEdge(h, w * 0.9, -1, tiers)
    .split("L")
    .reverse()
    .filter(Boolean)
    .map((q) => `L${q}`)
    .join("");

  return (
    <g transform={`translate(${x} ${baseY})`}>
      {/* Main carved sandstone tower mass */}
      <path className="aw-stone" d={`M${-w} 0${leftEdge}L0 ${-h}L0 0Z`} />
      <path className="aw-stone-shade" d={`M${w} 0${rightEdge}L0 ${-h}L0 0Z`} />

      {/* Warm sunlit rim catching the left (eastern morning) face */}
      <path className="aw-lit" d={`M0 0V${-h}${litEdge}L${-w * 0.9} 0Z`} />

      {/* Stepped carved sandstone cornice shadow bands & highlights */}
      {Array.from({ length: tiers }, (_, i) => {
        const t = i / tiers;
        const half = w * Math.sqrt(Math.max(0, 1 - t ** 1.85)) + 0.6;
        const y = -h * (0.2 + 0.72 * t);
        return (
          <g key={i}>
            <path
              className="aw-recess"
              d={`M${point(-half * 0.94, y - h * 0.008)}H${(half * 0.94).toFixed(1)}`}
              strokeWidth={i < 3 ? "1.35" : "1"}
            />
            <path
              className="aw-rim-line"
              d={`M${point(-half, y - h * 0.022)}H${(half * 0.25).toFixed(1)}`}
              strokeWidth="0.7"
            />
          </g>
        );
      })}

      {/* Vertical carved lotus-petal ribs rising toward the spire */}
      <path
        className="aw-rib"
        d={`M${point(-w * 0.44, -h * 0.22)}Q${point(-w * 0.34, -h * 0.62)} ${point(-w * 0.1, -h * 0.92)}M${point(w * 0.44, -h * 0.22)}Q${point(w * 0.34, -h * 0.62)} ${point(w * 0.1, -h * 0.92)}M0 ${(-h * 0.24).toFixed(1)}V${(-h * 0.94).toFixed(1)}`}
      />

      {/* Base sanctuary pediment & dark inner portal niche */}
      <path className="aw-stone-mid" d={`M${-w * 0.84} 0V${-h * 0.2}L0 ${-h * 0.31}L${w * 0.84} ${-h * 0.2}V0Z`} />
      <path className="aw-rim-line" d={`M${-w * 0.84} ${-h * 0.2}L0 ${-h * 0.31}L${w * 0.84} ${-h * 0.2}`} strokeWidth="1" />
      <path className="aw-dark" d={`M${-w * 0.28} 0V${-h * 0.14}Q0 ${-h * 0.19} ${w * 0.28} ${-h * 0.14}V0Z`} />

      {/* Fine lotus finial spire tip */}
      <path className="aw-stone" d={`M-1.1 ${-h + 2}L0 ${-h - 7}L1.1 ${-h + 2}Z`} />
      <path className="aw-lit" d={`M-0.9 ${-h + 2}L0 ${-h - 7}V${-h + 2}Z`} />
    </g>
  );
}

/** Traditional stepped sandstone gallery pediment (ហោជាង) on Angkor Wat roofs. */
function TemplePediment({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="aw-stone" d={`M${-w} 0L0 ${-h}L${w} 0Z`} />
      <path className="aw-stone-shade" d={`M0 0V${-h}L${w} 0Z`} />
      <path className="aw-stone-mid" d={`M${-w * 0.68} 0L0 ${-h * 0.68}L${w * 0.68} 0Z`} />
      <path className="aw-rim-line" d={`M${-w} 0L0 ${-h}L${w} 0`} strokeWidth="1.05" />
      <path className="aw-dark" d={`M${-w * 0.24} 0V${-h * 0.32}L0 ${-h * 0.42}L${w * 0.24} ${-h * 0.32}V0Z`} />
    </g>
  );
}

/** Realistic layered Cambodian Sugar Palm (ដើមត្នោត) with ringed trunk, palm fruit & feathery fan crown. */
function FarPalm({ x, h, lean = 0 }: { x: number; h: number; lean?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path
        className="aw-palm-trunk"
        d={`M-2.2 0Q${lean - 3.2} ${-h * 0.48} ${lean} ${-h}H${lean + 2.2}Q${lean + 0.2} ${-h * 0.48} 2.2 0Z`}
      />
      <path
        className="aw-palm-lit"
        d={`M-2.2 0Q${lean - 3.2} ${-h * 0.48} ${lean} ${-h}H${lean + 0.7}Q${lean - 1.8} ${-h * 0.48} -0.5 0Z`}
      />
      <circle className="aw-palm-trunk" cx={lean - 2.2} cy={-h + 5.5} r="2.3" />
      <circle className="aw-palm-trunk" cx={lean + 2.6} cy={-h + 6} r="2.2" />
      <g className="aw-palm-crown" transform={`translate(${lean + 1} ${-h})`}>
        {Array.from({ length: 18 }, (_, i) => {
          const a = -215 + i * 14.5;
          const len = i % 2 === 0 ? 22 : 18.5;
          return (
            <path
              key={i}
              transform={`rotate(${a})`}
              d={`M0 0Q${len * 0.45} -4.6 ${len} -2.4L${len * 0.84} 0L${len} 2.4Q${len * 0.45} 4.6 0 0Z`}
            />
          );
        })}
      </g>
    </g>
  );
}

/**
 * Architecturally faithful, atmospherically realistic 2D Angkor Wat & Siem Reap horizon:
 * layered Kulen hills, morning mist, 5 iconic carved lotus Prasat towers, 3 concentric
 * colonnaded sandstone galleries, central West Gopura & flanking libraries, lush Angkor
 * jungle canopy, sugar palms, egrets, and a subtle reflective moat shoreline.
 */
export function Horizon() {
  return (
    <svg className="horizon" viewBox="0 -224 1600 224" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {/* Distant layered Phnom Kulen mountain ridge & atmospheric mist */}
      <path className="horizon-hills-far" d="M0 0V-66Q180 -118 390 -72T810 -78T1200 -64T1600 -74V0Z" />
      <path className="horizon-hills" d="M0 0V-44Q150 -86 330 -48T690 -54T1060 -42T1350 -58T1600 -44V0Z" />

      {/* Graceful flock of distant morning egrets (កុកស) gliding above Siem Reap */}
      <g fill="none" stroke="#fff7df" strokeWidth="1.35" strokeLinecap="round" opacity=".72">
        <path d="M242 -142q6 -6 12 0q6 -6 12 0" />
        <path d="M276 -156q5 -5 10 0q5 -5 10 0" />
        <path d="M302 -136q4 -4 8 0q4 -4 8 0" />
        <path d="M1180 -148q6 -6 12 0q6 -6 12 0" />
        <path d="M1214 -162q4.5 -4.5 9 0q4.5 -4.5 9 0" />
      </g>

      {/* Distant dark-green Angkor jungle treeline behind the outer enclosure */}
      <path
        className="aw-jungle-far"
        d="M0 0V-24Q26 -42 54 -26Q86 -46 120 -25Q154 -44 190 -24Q228 -44 268 -24Q304 -46 346 -22Q384 -42 422 -24H1018Q1056 -44 1094 -24Q1134 -46 1174 -25Q1214 -44 1254 -24Q1294 -46 1338 -25Q1378 -44 1420 -24Q1462 -44 1504 -26Q1548 -42 1600 -24V0Z"
      />

      {/* === ANGKOR WAT TEMPLE COMPLEX (Realistic West-Facing Elevation) === */}
      <g className="aw-complex">
        {/* Background Tier 3: Pyramidal Bakan Upper Terrace supporting the 3 main towers */}
        <path className="aw-stone-shade" d="M584 -54H856L846 -78H594Z" />
        <path className="aw-stone" d="M584 -54H726V-78H594Z" />
        <path className="aw-rim-line" d="M594 -78H846M588 -66H852" strokeWidth="0.9" />
        {/* Upper Bakan recessed pillared niches */}
        <path
          className="aw-dark"
          d={Array.from({ length: 12 }, (_, i) => `M${604 + i * 20} -56V-72h8V-56Z`).join("")}
        />

        {/* 5 Iconic Angkor Wat Lotus-Bud Prasat Towers (Quincunx Proportions) */}
        <FarTower x={528} baseY={-26} h={94} w={16.5} tiers={7} />
        <FarTower x={912} baseY={-26} h={94} w={16.5} tiers={7} />
        <FarTower x={632} baseY={-56} h={134} w={21.5} tiers={8} />
        <FarTower x={808} baseY={-56} h={134} w={21.5} tiers={8} />
        <FarTower x={720} baseY={-60} h={154} w={26.5} tiers={10} />

        {/* Tier 2: Cruciform Gallery with Curved Corbelled Sandstone Roofs */}
        <path className="aw-stone-shade" d="M500 -34H940L926 -50H514Z" />
        <path className="aw-stone" d="M500 -34H726V-50H514Z" />
        <path className="aw-stone-mid" d="M512 -50Q616 -58 720 -55Q824 -58 928 -50Z" />
        <path className="aw-rim-line" d="M508 -50H932M500 -34H940" strokeWidth="1" />
        {/* Tier 2 recessed colonnade gallery */}
        <path
          className="aw-dark"
          d={Array.from({ length: 22 }, (_, i) => `M${516 + i * 19} -35V-46h8.5V-35Z`).join("")}
        />
        <TemplePediment x={580} y={-48} w={24} h={18} />
        <TemplePediment x={860} y={-48} w={24} h={18} />
        <TemplePediment x={720} y={-50} w={34} h={27} />

        {/* Twin Outer Sandstone Libraries (បណ្ណាល័យ) flanking the main enclosure */}
        {[448, 992].map((lx) => (
          <g key={lx} transform={`translate(${lx} 0)`}>
            <path className="aw-stone" d="M-28 0V-18H28V0Z" />
            <path className="aw-stone-shade" d="M0 0V-18H28V0Z" />
            <path className="aw-stone-mid" d="M-32 -18L-20 -29H20L32 -18Z" />
            <TemplePediment x={0} y={-28} w={16} h={13} />
            <path className="aw-dark" d="M-18 -2V-13h6V-2ZM-3 -2V-14h6V-2ZM12 -2V-13h6V-2Z" />
          </g>
        ))}

        {/* Tier 1: Long Outer Bas-Relief Colonnade Gallery */}
        <path className="aw-stone" d="M412 0V-24H1028V0Z" />
        <path className="aw-stone-shade" d="M720 0V-24H1028V0Z" />
        {/* Corbelled gallery roof with stepped eaves & warm sandstone rim highlight */}
        <path className="aw-stone-mid" d="M404 -24L418 -35H1022L1036 -24Z" />
        <path className="aw-lit" d="M404 -24L418 -35H720V-24Z" />
        <path className="aw-rim-line" d="M416 -35H1024M406 -24H1034" strokeWidth="1" />
        {/* Rhythmic carved square sandstone colonnade pillars (dark shadow bays between columns) */}
        <path
          className="aw-dark"
          d={Array.from({ length: 37 }, (_, i) => `M${424 + i * 16.2} -4V-20h8.2V-4Z`).join("")}
        />
        {/* Carved gallery base plinth & weathered sandstone masonry courses */}
        <path className="aw-stone-mid" d="M402 0H1038V-5H402Z" />
        <path className="aw-rim-line" d="M404 -5H1036" strokeWidth="0.9" />

        {/* Grand Central West Entrance Gopura Pavilion & Stepped Axial Stairway */}
        <g transform="translate(720 0)">
          <path className="aw-stone" d="M-56 0V-28H56V0Z" />
          <path className="aw-stone-shade" d="M0 0V-28H56V0Z" />
          <path className="aw-stone-mid" d="M-64 -28L-46 -42H46L64 -28Z" />
          <path className="aw-lit" d="M-64 -28L-46 -42H0V-28Z" />
          <TemplePediment x={-34} y={-28} w={20} h={16} />
          <TemplePediment x={34} y={-28} w={20} h={16} />
          <TemplePediment x={0} y={-36} w={30} h={25} />
          {/* Grand shadowed central axial archway & stone terrace stairs */}
          <path className="aw-dark" d="M-12 0V-22Q0 -28 12 -22V0Z" />
          <path className="aw-dark" d="M-40 -3V-19h10V-3ZM30 -3V-19h10V-3Z" />
          <path className="aw-stone-mid" d="M-24 0H24L20 -5H-20Z" />
        </g>

        {/* Outer corner entrance pavilions on left & right wings */}
        <TemplePediment x={450} y={-34} w={18} h={14} />
        <TemplePediment x={990} y={-34} w={18} h={14} />
      </g>

      {/* Iconic Cambodian Sugar Palms (ដើមត្នោត) framing Angkor Wat */}
      {([[58, 78, -4], [104, 102, 5], [186, 72, -3], [312, 106, 4], [364, 82, -5], [1068, 94, 5], [1132, 74, -4], [1238, 104, 3], [1292, 80, -5], [1418, 96, 4], [1532, 72, -3]] as const).map(([x, h, lean]) => (
        <FarPalm key={x} x={x} h={h} lean={lean} />
      ))}

      {/* Foreground lush Angkor rainforest canopy hugging the sides of the temple & causeway */}
      <path
        className="aw-jungle-near"
        d="M0 0V-14Q14 -28 28 -15Q42 -32 60 -16Q80 -30 98 -14Q118 -29 140 -14Q168 -26 190 -12Q218 -28 248 -14Q278 -30 308 -13Q342 -28 374 -12Q396 -22 414 -10V0ZM1026 0V-10Q1050 -26 1078 -13Q1108 -30 1138 -14Q1172 -28 1204 -14Q1236 -30 1268 -13Q1302 -28 1334 -14Q1368 -28 1402 -12Q1434 -30 1468 -14Q1504 -28 1540 -13Q1570 -26 1600 -14V0Z"
      />

      {/* Subtle sunlit Angkor moat shoreline reflection along the temple base */}
      <path className="aw-moat-glint" d="M420 -1.5H680M740 -1.5H1010M510 -4H610M820 -4H920" />
    </svg>
  );
}

export function SkyCloud() {
  return (
    <svg className="sky-cloud" viewBox="0 0 230 90" aria-hidden="true">
      <defs><linearGradient id="cloud" x2="0" y2="1"><stop stopColor="#fff" /><stop offset=".55" stopColor="#fffaf0" /><stop offset="1" stopColor="#d9cfe6" stopOpacity=".55" /></linearGradient></defs>
      <path d="M20 78C-6 74 0 50 24 52C22 30 52 22 66 36C74 6 118 0 130 28C150 14 178 24 176 46C204 38 230 58 208 74C200 80 40 82 20 78Z" fill="url(#cloud)" opacity=".94" />
      <path d="M30 58Q38 46 54 52M72 42Q86 22 108 32M136 38Q152 28 164 42M178 58Q190 52 200 60M64 66Q92 56 122 66M136 64Q152 58 168 66" fill="none" stroke="#c3b6d6" strokeWidth="2" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

/** Cambodian lotus pond (ត្រពាំងឈូក), budding lotuses, reeds & morning water ripples. */
export function Foreground({ shift }: { shift: number }) {
  return (
    <svg viewBox="0 0 900 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={`M0 78Q120 ${62 + shift} 260 76T560 72T900 78V130H0Z`} fill="#4f7f9f" />
      <path d={`M0 84Q120 ${68 + shift} 260 82T560 78T900 84V130H0Z`} fill="#7fb6d3" />
      <path d="M40 104h70M180 116h110M340 98h60M470 118h90M640 102h80M770 114h90" stroke="#d6eef8" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      {[70, 250, 420, 610, 800].map((x, i) => (
        <g key={x} transform={`translate(${x + shift * 3} ${100 + (i % 2) * 10})`} stroke="#2f4f2c" strokeWidth="1.1" strokeLinejoin="round">
          <path d="M-54 6a30 9 0 1 0 42 -6l-18 6zM18 12a26 8 0 1 0 36 -9l-14 8z" fill="#6f9a4e" />
          <path d="M-40 6l-10 5M-32 7l0 7M-24 6l12 4M36 12l-8 6M40 12l6 7" stroke="#a9c97c" />
          {/* Secondary closed lotus bud (ផ្កាឈូកក្រពុំ) beside the open lotus */}
          <g className="reed" style={{ animationDelay: `${-i * 0.6 - 0.35}s` }}>
            <path d="M26 8Q28 -10 24 -22" stroke="#547f3d" strokeWidth="3" fill="none" />
            <path d="M24 -20Q16 -28 24 -42Q32 -28 24 -20Z" fill="#f3d6e8" stroke="#7a4f8f" />
            <path d="M24 -22V-38" stroke="#c88ab0" strokeWidth=".9" opacity=".6" />
          </g>
          {/* Full blooming Khmer sacred lotus with golden seedpod */}
          <g className="reed" style={{ animationDelay: `${-i * 0.6}s` }} stroke="#7a4f8f">
            <path d="M0 4V-30" stroke="#547f3d" strokeWidth="4" />
            <path d="M0 -26Q-34 -28 -34 -52Q-16 -50 -8 -38Q-22 -56 -12 -72Q0 -62 0 -48Q0 -62 12 -72Q22 -56 8 -38Q16 -50 34 -52Q34 -28 0 -26Z" fill={["#dccdf5", "#fff3cd", "#c9e8f7"][i % 3]} />
            <path d="M0 -26Q-15 -46 0 -70Q15 -46 0 -26Z" fill="#fffaf2" />
            <path d="M0 -30V-60M-5 -36Q-8 -48 -2 -60M5 -36Q8 -48 2 -60M-14 -34Q-24 -40 -28 -48M14 -34Q24 -40 28 -48" fill="none" opacity=".45" />
            <path d="M-7 -29Q0 -38 7 -29Z" fill="#e6b550" />
            <path d="M-4 -31H4" stroke="#fff7d2" strokeWidth="1.2" strokeDasharray="0 2" />
          </g>
        </g>
      ))}
      {[14, 160, 338, 520, 706, 870].map((x, i) => (
        <g key={x} className="reed" style={{ animationDelay: `${-i * 0.45}s` }} fill="none" strokeLinecap="round">
          <path d={`M${x} 100Q${x - 4} 50 ${x - 18} 22M${x + 6} 100Q${x + 6} 44 ${x + 10} 10M${x + 12} 100Q${x + 18} 58 ${x + 34} 30M${x + 2} 100Q${x - 10} 70 ${x - 30} 56`} stroke="#4a6e35" strokeWidth="4" />
          <path d={`M${x + 9.6} 20V-4M${x - 16} 28L${x - 22} 8`} stroke="#8a5f2d" strokeWidth="8" />
        </g>
      ))}
    </svg>
  );
}
