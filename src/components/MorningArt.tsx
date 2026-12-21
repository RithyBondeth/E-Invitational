const LINE = "#4d3322";
const SKIN = ["#c98f63", "#d9a47a", "#e2b189"];

interface PersonProps {
  x: number; look?: number; woman?: boolean; top: string; skirt: string;
  carry?: "fruit" | "flowers" | "box" | "none"; delay?: number; greet?: boolean;
}

/** Weaves, tiles, grain and soft light shared by every drawing on the page. */
export function ArtTextures() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <pattern id="tx-brocade" width="7" height="8" patternUnits="userSpaceOnUse">
          <path d="M3.5 .8L6 4L3.5 7.2L1 4Z" fill="none" stroke="#f6d684" strokeWidth=".55" />
          <path d="M3.5 2.7L4.5 4L3.5 5.3L2.5 4Z" fill="#f6d684" /><path d="M0 -.6L.6 0L0 .6ZM7 -.6L6.4 0L7 .6ZM0 7.4L.6 8L0 8.6ZM7 7.4L6.4 8L7 8.6Z" fill="#f6d684" />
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
        {([["gold", "#c08a35", "#fff0bd", "#d9a441"], ["lavender", "#7d62b8", "#efe7fc", "#a48bd6"], ["cream", "#d59b3e", "#fffdf0", "#eccb84"], ["sky", "#4f93c0", "#e6f5fd", "#8cc4e4"]] as const).map(([id, deep, pale, tip]) => (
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
  <><circle cx={x} cy={y} r={r} fill={fill} strokeWidth=".6" /><circle cx={x} cy={y} r={r} fill="url(#tx-ball)" stroke="none" /></>
);

/** A guest in ceremonial dress, about 100 units tall and standing on y = 0. */
function Person({ x, look = 0, woman = false, top, skirt, carry = "none", delay = 0, greet = false }: PersonProps) {
  const skin = SKIN[look % 3];
  const arms = greet
    ? "M-11 -67L-12.4 -56L-1.4 -63.5M11 -67L12.4 -56L1.4 -63.5"
    : carry === "none" ? "M-11 -68Q-17 -57 -13 -45M11 -68Q17 -57 13 -45" : "M-11 -67L-13 -56L-6 -53M11 -67L13 -56L6 -53";
  const sleeves = greet || carry !== "none" ? "M-11 -67.5L-12.6 -58M11 -67.5L12.6 -58" : "M-11 -68Q-15 -61 -15 -55M11 -68Q15 -61 15 -55";
  return (
    <g transform={`translate(${x} 0)`} stroke={LINE} strokeWidth=".75" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="2" cy="1" rx="19" ry="3.6" fill={LINE} opacity=".16" stroke="none" />
      <ellipse cx="1" cy=".6" rx="13" ry="2.2" fill={LINE} opacity=".22" stroke="none" />
      <g className="walker" style={{ animationDelay: `${-delay}s` }}>
        <path d="M-6 -3L-9 1H-2V-4ZM5 -4V1H12L8 -3Z" fill="url(#tx-gold)" />
        {woman ? (
          <>
            <Shaded d="M-11 -48Q-13 -38 -12.6 -26L-14 -3Q0 2 14 -3L12.6 -26Q13 -38 11 -48Z" fill={skirt} weave="brocade" />
            <path d="M-7 -44Q-9 -24 -8 -5M8 -44Q10 -24 9.4 -5M-2.6 -46Q-4 -24 -3 -3" stroke="#2a1430" strokeWidth="1.1" opacity=".22" fill="none" />
            <Shaded d="M-13.4 -12Q0 -7 13.4 -12L14 -3Q0 2 -14 -3Z" fill="#e6b550" light="fall" />
            <path d="M-12.6 -6.6l2.5 -3.4 2.6 4.4 2.6 -3.6 2.5 4 2.5 -3.8 2.6 4 2.5 -4.2 2.6 3.6 2.4 -4" stroke="#8c4a1c" strokeWidth=".8" fill="none" />
            <Shaded d="M1 -47Q-1.6 -26 .6 -4L6.4 -4.6Q4 -26 6 -47Z" fill={skirt} />
            <path d="M2.6 -46Q.6 -26 2.4 -4.4M4.4 -46Q2.4 -26 4.4 -4.6" stroke="#f1cb74" strokeWidth=".9" fill="none" />
            <path d="M-11.3 -48.6H11.3V-44.8H-11.3Z" fill="url(#tx-gold)" /><path d="M-9 -46.7H9" stroke="#8c5a16" strokeWidth=".9" strokeDasharray="0 2.6" />
          </>
        ) : (
          <>
            <Shaded d="M-9 -24L-7.6 -3H-2.4L-2 -24ZM9 -24L7.6 -3H2.4L2 -24Z" fill="#fffaf0" />
            <path d="M-7.6 -9q2.4 1.2 5 0M2.6 -9q2.4 1.2 5 0" stroke="#b9a98c" strokeWidth=".6" fill="none" />
            <Shaded d="M-11 -46H11Q14.6 -34 12 -22Q8 -17 2 -20L0 -30L-2 -20Q-8 -17 -12 -22Q-14.6 -34 -11 -46Z" fill={skirt} weave="brocade" />
            <path d="M-8 -41Q-11 -31 -8.6 -21M8 -41Q11 -31 8.6 -21M-4 -40Q-5.6 -30 -4.6 -21M4 -40Q5.6 -30 4.6 -21" stroke="#2a1430" strokeWidth="1" opacity=".25" fill="none" />
            <path d="M-12.2 -23.4Q-8 -18.6 -2.2 -21.4M12.2 -23.4Q8 -18.6 2.2 -21.4" stroke="#f1cb74" strokeWidth="1.5" fill="none" />
            <Shaded d="M-2.4 -43H2.4Q3.6 -33 0 -26Q-3.6 -33 -2.4 -43Z" fill={skirt} weave="brocade" />
            <path d="M-11.4 -47H11.4V-42.6H-11.4Z" fill="url(#tx-gold)" /><path d="M-2.4 -47.6H2.4V-42H-2.4Z" fill="#fff0b8" />
          </>
        )}
        <path d="M-4 -80H4V-70H-4Z" fill={skin} /><path d="M-4 -79Q0 -74.6 4 -79V-76Q0 -72.4 -4 -76Z" fill="#6b2f18" opacity=".3" stroke="none" />
        <Shaded d="M-12.4 -68Q-11 -72 -4.6 -73Q0 -70.6 4.6 -73Q11 -72 12.4 -68L10.6 -56L11 -46H-11L-10.6 -56Z" fill={top} weave={woman ? "lace" : undefined} />
        <path d="M-9.6 -52Q-5 -50 -2 -52.6M9.6 -56Q6.4 -53.4 3 -54" stroke="#3b1f3a" strokeWidth=".7" opacity=".3" fill="none" />
        {woman ? (
          <>
            <Shaded d="M-11.6 -70.6Q2 -62 11 -48.4L5.6 -46Q-4 -58 -12.4 -62.6Z" fill="#fff3cd" />
            <path d="M-11.8 -68.4Q1 -60 9.6 -47.6M-12 -65.4Q-1 -58 7.4 -46.6" stroke="#d3a24a" strokeWidth=".7" fill="none" />
          </>
        ) : (
          <>
            <path d="M0 -71V-47.6" stroke="#b98a2e" strokeWidth=".8" fill="none" />
            {[-68, -63, -58, -53].map((y) => <circle key={y} cy={y} r="1.1" fill="#f3cf6e" strokeWidth=".4" />)}
            <path d="M-4.4 -73.6Q0 -70.8 4.4 -73.6L4.2 -76.4Q0 -73.8 -4.2 -76.4Z" fill={top} />
          </>
        )}
        {woman && <><path d="M-6 -72.4Q0 -66 6 -72.4" stroke="#d99f35" strokeWidth="2" fill="none" /><path d="M-5.4 -71.4Q0 -65.4 5.4 -71.4" stroke="#fff0b8" strokeWidth=".9" strokeDasharray="0 1.7" fill="none" /></>}
        {woman && <><circle cy="-100" r="5" fill="#241a15" /><path d="M-3.4 -101.6Q-1 -104.4 2.4 -103.4" stroke="#8a6a58" strokeWidth=".8" fill="none" /></>}
        <circle cx="-9" cy="-85.4" r="1.7" fill={skin} /><circle cx="9" cy="-85.4" r="1.7" fill={skin} />
        <path d="M-8.8 -88Q-9 -96 0 -96Q9 -96 8.8 -88Q8.8 -80.6 3.4 -77.6Q0 -76 -3.4 -77.6Q-8.8 -80.6 -8.8 -88Z" fill={skin} />
        <path d="M-8.8 -88Q-9 -96 0 -96Q9 -96 8.8 -88Q8.8 -80.6 3.4 -77.6Q0 -76 -3.4 -77.6Q-8.8 -80.6 -8.8 -88Z" fill="url(#tx-face)" stroke="none" />
        <circle cx="-5" cy="-82.6" r="2" fill="#d9583f" opacity=".26" stroke="none" /><circle cx="5" cy="-82.6" r="2" fill="#d9583f" opacity=".26" stroke="none" />
        <path d={woman ? "M-9.4 -84Q-11.4 -98 0 -98.4Q11.4 -98 9.4 -84Q8 -91.6 0 -93.6Q-8 -91.6 -9.4 -84Z" : "M-9.4 -86Q-10.6 -98 1 -98Q10.6 -97 9.4 -86Q8.4 -91.4 3 -92Q-5 -90.6 -7.4 -92Q-9 -90 -9.4 -86Z"} fill="#241a15" />
        <path d="M-7 -93Q-4 -96.6 .6 -96.6M-6 -91.6Q-3.6 -94.6 -.6 -95M4 -96Q7 -94.6 8 -91" stroke="#8a6a58" strokeWidth=".6" opacity=".8" fill="none" />
        {woman && <>
          <path d="M-5.6 -98Q0 -101.6 5.6 -98" stroke="#d99f35" strokeWidth="2.2" fill="none" /><path d="M-5 -98.6Q0 -101.8 5 -98.6" stroke="#fff0b8" strokeWidth=".8" strokeDasharray="0 1.8" fill="none" />
          {[[7, -96.4], [8.8, -94], [6.4, -93.6]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="1.5" fill="#fffaf0" strokeWidth=".3" />)}
          <path d="M-9.2 -83.4v2.4M9.2 -83.4v2.4" stroke="#d99f35" strokeWidth="1.6" />
        </>}
        <path d="M-5.6 -88.6q1.7 -1.3 3.3 -.3M2.3 -88.9q1.7 -1 3.3 .3" stroke="#241a15" strokeWidth=".8" fill="none" />
        <path d="M-5.2 -85.8q1.5 1.4 3 .1M2.2 -85.7q1.5 1.3 3 -.1" stroke="#241a15" strokeWidth=".95" fill="none" />
        <path d="M.2 -85.4Q1.2 -83.4 .3 -82.8L-.7 -82.7" stroke="#8a4a2c" strokeWidth=".6" fill="none" />
        <path d="M-2.1 -80.6Q0 -81.3 2.1 -80.6Q0 -78.7 -2.1 -80.6Z" fill={woman ? "#b8443f" : "#a8614c"} stroke="none" />
        <path d="M-2.4 -80.7Q0 -79.5 2.4 -80.7" stroke="#6e2a22" strokeWidth=".5" fill="none" />

        <path d={arms} stroke={LINE} strokeWidth="5.2" fill="none" /><path d={arms} stroke={skin} strokeWidth="4" fill="none" />
        <path d={sleeves} stroke={LINE} strokeWidth="7" fill="none" /><path d={sleeves} stroke={top} strokeWidth="5.8" fill="none" />
        <path d={sleeves} stroke="#fff" strokeWidth="1.6" opacity=".28" fill="none" transform="translate(-1 0)" />
        {greet ? (
          <>
            <path d="M-2.6 -62Q-3 -70 0 -75V-61ZM2.6 -62Q3 -70 0 -75V-61Z" fill={skin} />
            <path d="M-4.4 -61.4l2.4 -1.8M4.4 -61.4l-2.4 -1.8" stroke="#e6b550" strokeWidth="1.7" />
          </>
        ) : carry !== "none" && (
          <>
            {carry === "fruit" && <>
              <path d="M-11 -57Q-15 -61 -11.6 -64Q-9 -61 -8 -57ZM11 -57Q15 -61 11.6 -64Q9 -61 8 -57Z" fill="#6f9a4e" />
              {([[-7.4, -60, "#e07a3c"], [0, -60.6, "#e9b23f"], [7.4, -60, "#8aa84f"], [-3.8, -66, "#c9443c"], [3.8, -66, "#e9b23f"], [0, -71.4, "#e07a3c"]] as const).map(([cx, cy, fill]) => <Fruit key={`${cx},${cy}`} x={cx} y={cy} fill={fill} />)}
              <path d="M0 -75Q.4 -77 1.6 -77.6" strokeWidth="1" fill="none" /><path d="M1 -76.6Q4 -80 7 -77.6Q4 -75.4 1 -76.6Z" fill="#6f9a4e" strokeWidth=".5" />
            </>}
            {carry === "flowers" && <>
              <Shaded d="M-12 -56Q-9 -72 0 -81Q9 -72 12 -56Z" fill="#6f9a4e" light="ball" />
              {[[-8, -59], [-2.8, -58.4], [2.8, -58.4], [8, -59], [-5.6, -64], [0, -63.6], [5.6, -64], [-3, -69], [3, -69], [0, -74]].map(([cx, cy], i) => (
                <g key={`${cx},${cy}`} transform={`translate(${cx} ${cy})`} stroke="none">
                  {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} transform={`rotate(${r})`} cy="-1.8" rx="1.5" ry="2" fill={["#cdbcf0", "#fff8ea", "#f2b8c9", "#a9daf3"][i % 4]} />)}
                  <circle r=".85" fill="#e9b23f" />
                </g>
              ))}
            </>}
            {carry === "box" && <>
              <Shaded d="M-10 -56V-67H10V-56Z" fill="#b93a35" weave="brocade" light="fall" /><Shaded d="M-11 -66V-70H11V-66Z" fill="#cf4a41" />
              <path d="M-1.6 -56V-70H1.6V-56Z" fill="url(#tx-gold)" strokeWidth=".5" />
              <path d="M0 -70Q-8 -78 -8 -71.6Q-5 -69 0 -70Q8 -78 8 -71.6Q5 -69 0 -70" fill="url(#tx-gold)" /><circle cy="-70.4" r="1.5" fill="#fff0b8" />
            </>}
            <path d="M-14 -56.6H14L10 -51H-10Z" fill="url(#tx-gold)" /><path d="M-5 -51H5L7 -47H-7Z" fill="url(#tx-gold)" />
            <path d="M-12.6 -55.2H12.6" stroke="#fff0b8" strokeWidth="1" strokeDasharray="0 2.2" /><path d="M-9.6 -52.6H9.6" stroke="#8c5a16" strokeWidth=".6" />
            <ellipse cx="-8" cy="-51.6" rx="3" ry="1.8" fill={skin} /><ellipse cx="8" cy="-51.6" rx="3" ry="1.8" fill={skin} />
          </>
        )}
      </g>
    </g>
  );
}

function Parasol({ x, h = 158, tiers = 3, delay = 0 }: { x: number; h?: number; tiers?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} 0)`} stroke={LINE} strokeWidth=".8" strokeLinejoin="round">
      <g className="walker" style={{ animationDelay: `${-delay}s` }}>
        <path d={`M-1.4 -40V${-h}H1.4V-40Z`} fill="url(#tx-gold)" strokeWidth=".5" />
        {Array.from({ length: tiers }, (_, i) => {
          const w = 34 - i * 8, y = -h + 34 - i * 17;
          return (
            <g key={i}>
              <Shaded d={`M${-w} ${y}Q${-w * 0.7} ${y - 15} 0 ${y - 17}Q${w * 0.7} ${y - 15} ${w} ${y}Z`} fill={i % 2 ? "#fff3cd" : "#f1c766"} weave={i % 2 ? undefined : "lace"} />
              {[-0.72, -0.4, -0.12, 0.12, 0.4, 0.72].map((k) => <path key={k} d={`M${w * k * 0.2} ${y - 16.8}Q${w * k * 0.9} ${y - 13} ${w * k} ${y}`} stroke="#b9852e" strokeWidth=".6" fill="none" />)}
              <Shaded d={`M${-w} ${y}${`q${w / 8} 8 ${w / 4} 0`.repeat(8)}`} fill="#fff8e4" light="fall" />
              <path d={`M${-w} ${y}H${w}`} stroke="#d99f35" strokeWidth="1.8" />
              {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${-w + (w / 4) * (k + 0.5)} ${y + 4}v3.4`} stroke="#c8473d" strokeWidth="1" strokeLinecap="round" />)}
            </g>
          );
        })}
        <path d={`M0 ${-h - 15}L-2.8 ${-h}H2.8Z`} fill="url(#tx-gold)" /><circle cy={-h - 1} r="2.6" fill="#f3cf6e" />
      </g>
    </g>
  );
}

function Garland({ from, to, y, dip }: { from: number; to: number; y: number; dip: number }) {
  const count = 11;
  return (
    <g>
      <path d={`M${from} ${y}Q${(from + to) / 2} ${y + dip * 2} ${to} ${y}`} fill="none" stroke="#7fa653" strokeWidth="3" />
      {Array.from({ length: count }, (_, i) => {
        const t = i / (count - 1);
        return (
          <g key={i} transform={`translate(${from + (to - from) * t} ${y + 4 * dip * t * (1 - t)})`} stroke={LINE} strokeWidth=".4">
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy="-2.6" rx="1.9" ry="2.6" fill={["#fff8dc", "#cdbcf0", "#a9daf3", "#f6cf74"][i % 4]} />)}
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
        <Shaded d="M168 0V-150H177V0ZM423 0V-150H432V0ZM232 0V-142H239V0ZM361 0V-142H368V0Z" fill="#e6b550" weave="wood" />
        <path d="M165 -12H180V0H165ZM420 -12H435V0H420ZM165 -146H180V-138H165ZM420 -146H435V-138H420ZM229 -8H242V0H229ZM358 -8H371V0H358Z" fill="url(#tx-gold)" />
        <Shaded d="M176 -146Q160 -70 178 -6H196Q186 -80 232 -142ZM424 -146Q440 -70 422 -6H404Q414 -80 368 -142Z" fill="#cdbcf0" light="fall" />
        <path d="M184 -136Q171 -70 183 -8M194 -138Q176 -76 188 -8M206 -140Q182 -84 192 -8M416 -136Q429 -70 417 -8M406 -138Q424 -76 412 -8M394 -140Q418 -84 408 -8" stroke="#6f56a3" strokeWidth=".9" opacity=".6" fill="none" />
        <path d="M189 -138Q173 -74 185 -8M200 -140Q179 -80 190 -8M411 -138Q427 -74 415 -8M400 -140Q421 -80 410 -8" stroke="#fff" strokeWidth="1.2" opacity=".45" fill="none" />
        <path d="M170 -62Q180 -57 190 -63M430 -62Q420 -57 410 -63" stroke="#e6b550" strokeWidth="3.4" fill="none" />
        <Shaded d="M146 -146L190 -190H410L454 -146Z" fill="#b8573f" weave="tiles" light="fall" /><Shaded d="M206 -190L240 -224H360L394 -190Z" fill="#c9654a" weave="tiles" light="fall" />
        <Shaded d="M252 -224L300 -282L348 -224Z" fill="#d67853" weave="tiles" light="round" />
        <path d="M272 -228L300 -264L328 -228Z" fill="url(#tx-gold)" /><path d="M281 -231L300 -256L319 -231Z" fill="#b8573f" />
        <path d="M300 -250Q293 -243 300 -234Q307 -243 300 -250ZM291 -233Q288 -239 295 -240Q297 -235 291 -233ZM309 -233Q312 -239 305 -240Q303 -235 309 -233Z" fill="#fff0b8" strokeWidth=".6" />
        <path d="M146 -146L190 -190M454 -146L410 -190M206 -190L240 -224M394 -190L360 -224M252 -224L300 -282L348 -224M190 -190H410M240 -224H360" stroke="#e6b550" strokeWidth="2.6" fill="none" />
        <path d="M300 -282Q297 -296 303 -306M146 -146Q132 -150 131 -166M454 -146Q468 -150 469 -166M206 -190Q195 -193 194 -205M394 -190Q405 -193 406 -205" fill="none" stroke="#8c5a16" strokeWidth="5" strokeLinecap="round" />
        <path d="M300 -282Q297 -296 303 -306M146 -146Q132 -150 131 -166M454 -146Q468 -150 469 -166M206 -190Q195 -193 194 -205M394 -190Q405 -193 406 -205" fill="none" stroke="#f3cf6e" strokeWidth="3.2" strokeLinecap="round" />
        <Shaded d={`M150 -146${"q12.5 15 25 0".repeat(12)}Z`} fill="#fff3cd" light="fall" />
        <path d={`M150 -146H450M156 -143${"q6.5 7 13 0t12 0".repeat(12)}`} stroke="#d99f35" strokeWidth="1" fill="none" />
        <Shaded d="M150 0H450V9H150Z" fill="#a97842" weave="wood" light="fall" /><path d="M252 0H348L356 9H244Z" fill="#b93a35" /><path d="M255 1.6H345" stroke="#f3cf6e" strokeWidth="1.2" />
      </g>
      <Garland from={176} to={300} y={-134} dip={11} /><Garland from={300} to={424} y={-134} dip={11} />
      <Person x={262} woman top="#cdbcf0" skirt="#7d62b8" greet look={1} />
      <Person x={336} top="#fff3cd" skirt="#3c7cab" greet look={0} delay={0.6} />
      <Person x={72} top="#a9daf3" skirt="#39506e" look={2} delay={0.2} />
      <Person x={106} woman top="#fff3cd" skirt="#c8473d" carry="flowers" look={1} delay={0.8} />
      <Person x={500} woman top="#cfdd92" skirt="#547f3d" carry="box" look={2} delay={0.4} />
      <Person x={538} top="#fff8ea" skirt="#7d62b8" look={0} delay={1} />
    </>
  );
}

function Procession() {
  return (
    <>
      <Parasol x={262} h={176} delay={0.3} /><Parasol x={344} h={176} delay={0.6} />
      <Person x={36} top="#fff8ea" skirt="#547f3d" carry="box" look={0} />
      <Person x={88} woman top="#cfdd92" skirt="#8aa84f" carry="fruit" look={1} delay={0.3} />
      <Person x={140} top="#a9daf3" skirt="#3c7cab" carry="fruit" look={2} delay={0.6} />
      <Person x={194} woman top="#fff3cd" skirt="#d59b3e" carry="flowers" look={0} delay={0.9} />
      <Person x={276} top="#f1c766" skirt="#7d62b8" look={1} delay={0.2} />
      <Person x={326} woman top="#cdbcf0" skirt="#c8473d" carry="flowers" look={2} delay={0.5} />
      <Person x={408} woman top="#a9daf3" skirt="#3c7cab" carry="fruit" look={1} delay={0.8} />
      <Person x={460} top="#fff3cd" skirt="#c8473d" carry="box" look={0} delay={0.1} />
      <Person x={512} woman top="#cdbcf0" skirt="#7d62b8" carry="fruit" look={2} delay={0.4} />
      <Person x={564} top="#cfdd92" skirt="#547f3d" carry="flowers" look={1} delay={0.7} />
    </>
  );
}

function Banquet() {
  const table = (x: number, tint: string) => (
    <g key={x} transform={`translate(${x} 0)`} stroke={LINE} strokeWidth="1.1" strokeLinejoin="round">
      <ellipse cx="0" cy="2" rx="78" ry="7" fill={LINE} opacity=".18" stroke="none" />
      <Shaded d="M-66 -46Q-72 -20 -75 0Q-60 7 -50 4Q-36 11 -24 7Q-10 12 0 8Q12 12 24 7Q36 11 50 4Q60 7 75 0Q72 -20 66 -46Z" fill={tint} />
      <path d="M-50 -41Q-57 -18 -56 4M-28 -37Q-31 -14 -30 8M-6 -36Q-7 -12 -6 9M18 -36Q21 -12 20 8M40 -39Q46 -16 44 5M58 -43Q64 -20 65 2" stroke="#59458a" strokeWidth="1.6" opacity=".24" fill="none" />
      <path d="M-44 -40Q-50 -18 -49 4M-22 -37Q-24 -14 -23 7M0 -36V8M24 -37Q27 -14 27 7M47 -40Q53 -18 52 3" stroke="#fff" strokeWidth="1.8" opacity=".5" fill="none" />
      <path d="M-73.4 -6Q-60 1 -50 -2Q-36 5 -24 1Q-10 6 0 2Q12 6 24 1Q36 5 50 -2Q60 1 73.4 -6" stroke="#d99f35" strokeWidth="1.6" fill="none" />
      <ellipse cx="0" cy="-46" rx="66" ry="12" fill="#fffaf0" /><ellipse cx="0" cy="-46" rx="66" ry="12" fill="url(#tx-round)" stroke="none" opacity=".6" />
      <ellipse cx="0" cy="-46" rx="61" ry="10.4" fill="none" stroke="#e6c98a" strokeWidth=".8" />
      <ellipse cx="-34" cy="-48" rx="18" ry="5" fill="#fff" /><ellipse cx="-34" cy="-48.6" rx="14" ry="3.6" fill="#a9daf3" />
      <Shaded d="M-47 -49Q-34 -66 -21 -49Q-34 -46 -47 -49Z" fill="#fffdf4" light="ball" />
      <path d="M-40 -54l1.4 .8M-35 -57l1.4 .6M-30 -54l1.4 -.6M-37 -51.4l1.4 .4M-31 -51l1.4 -.4M-43 -51l1.2 .4M-26 -51.4l1.2 -.4" stroke="#cdbf9d" strokeWidth=".8" />
      <ellipse cx="34" cy="-48" rx="18" ry="5" fill="#fff" /><ellipse cx="34" cy="-48.6" rx="14.4" ry="3.6" fill="#e6b550" />
      <Shaded d="M21 -49Q26 -61 34 -57Q43 -63 47 -49Q34 -45.6 21 -49Z" fill="#c4622f" light="ball" /><path d="M27 -54l3 4M33 -55l3 5M39 -55l2.4 4" stroke="#7a3314" strokeWidth=".9" /><path d="M24 -49.6q3 -4 6 0M40 -49.4q3 -4 6 0" stroke="#547f3d" strokeWidth="1.8" fill="none" />
      <Shaded d="M-13 -50Q-13 -41 0 -41T13 -50Z" fill="#b93a35" /><path d="M-11.4 -45Q0 -41 11.4 -45" stroke="#f3cf6e" strokeWidth="1" fill="none" />
      <ellipse cx="0" cy="-50" rx="13" ry="3.6" fill="#e9a23c" /><ellipse cx="-2" cy="-50.4" rx="8" ry="1.6" fill="#ffd98a" stroke="none" />
      <path d="M-7 -51l4 -2.4 4 2.4 5 -1.6" stroke="#547f3d" strokeWidth="1.6" fill="none" /><circle cx="5" cy="-49.4" r="1.1" fill="#c9443c" strokeWidth=".3" />
      {[-56, 56].map((gx) => <g key={gx} strokeWidth=".6"><path d={`M${gx - 2.6} -59L${gx - 2} -46.6H${gx + 2}L${gx + 2.6} -59Z`} fill="#dff1f8" opacity=".85" /><path d={`M${gx - 2.3} -53.6L${gx - 2} -47H${gx + 2}L${gx + 2.3} -53.6Z`} fill="#e9a23c" stroke="none" /></g>)}
      <g className="steam" fill="none" stroke="#fffdf4" strokeWidth="1.7" strokeLinecap="round">
        <path d="M-5 -56q-4 -6 0 -12t0 -12" /><path d="M1 -57q4 -7 0 -14t1 -13" /><path d="M7 -56q-4 -5 0 -10t0 -10" />
      </g>
    </g>
  );
  return (
    <>
      <path d="M-20 -236Q300 -170 620 -236" fill="none" stroke={LINE} strokeWidth="1.4" />
      {[40, 120, 200, 300, 400, 480, 560].map((x, i) => {
        const y = -236 + 33 * (1 - ((x - 300) / 320) ** 2);
        return (
          <g key={x} transform={`translate(${x} ${y})`}><g className="lantern" style={{ animationDelay: `${-i * 0.5}s` }} stroke={LINE} strokeWidth=".9">
            <path d="M0 0V9" /><ellipse cy="24" rx="24" ry="22" fill="#fff0b4" opacity=".28" stroke="none" /><ellipse cy="24" rx="16" ry="15" fill={["#cdbcf0", "#fdf0b4", "#a9daf3", "#cfdd92"][i % 4]} /><ellipse cy="24" rx="16" ry="15" fill="url(#tx-ball)" stroke="none" />
            <path d="M-11 13.4Q-17 24 -11 34.6M-6 10.4Q-9 24 -6 37.6M0 9V39M6 10.4Q9 24 6 37.6M11 13.4Q17 24 11 34.6" fill="none" strokeWidth=".7" opacity=".5" /><path d="M-6 9H6M-6 39H6M0 39V50M-3 40V47M3 40V47" stroke="#b9852e" strokeWidth="2" />
          </g></g>
        );
      })}
      <g transform="translate(0 -14)">
        <Person x={176} woman top="#cfdd92" skirt="#547f3d" look={1} /><Person x={232} top="#a9daf3" skirt="#3c7cab" look={0} delay={0.5} />
        <Person x={368} woman top="#cdbcf0" skirt="#7d62b8" look={2} delay={0.3} /><Person x={424} top="#fff3cd" skirt="#c8473d" look={1} delay={0.9} />
        <Person x={60} top="#f1c766" skirt="#7d62b8" carry="fruit" look={2} delay={0.2} /><Person x={542} woman top="#fff3cd" skirt="#d59b3e" carry="fruit" look={0} delay={0.7} />
      </g>
      {table(118, "#e5dbf8")}{table(300, "#fff3cd")}{table(482, "#d7eefa")}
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

/** One side of a lotus-bud tower: each tier steps in and flares at its cornice. */
function towerEdge(h: number, w: number, side: number) {
  const tiers = 8;
  let d = "";
  for (let i = 0; i <= tiers; i++) {
    const t = i / tiers;
    const half = w * Math.sqrt(Math.max(0, 1 - t ** 1.9)) + 1;
    const y = -h * (0.24 + 0.66 * t);
    d += `L${point(side * half, y)}L${point(side * (half + w * 0.1), y - h * 0.018)}L${point(side * half * 0.95, y - h * 0.036)}`;
  }
  return d;
}

function FarTower({ x, h, w }: { x: number; h: number; w: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M${-w} 0${towerEdge(h, w, -1)}L0 ${-h}V0Z`} />
      <path d={`M${w} 0${towerEdge(h, w, 1)}L0 ${-h}V0Z`} />
      <path className="horizon-lit" d={`M0 0V${-h}${towerEdge(h, w * 0.92, -1).split("L").reverse().filter(Boolean).map((q) => `L${q}`).join("")}L${-w * 0.92} 0Z`} />
    </g>
  );
}

function FarPalm({ x, h }: { x: number; h: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M-1.8 0Q-3 ${-h / 2} 0 ${-h}H1.8Q0 ${-h / 2} 1.8 0Z`} />
      {Array.from({ length: 15 }, (_, i) => (
        <path key={i} transform={`translate(1 ${-h}) rotate(${-205 + i * 16.4})`} d="M0 0L9 -4L19 -2.6L16 0L19 2.6L9 4Z" />
      ))}
    </g>
  );
}

/** Angkor on the horizon, far behind the guests. */
export function Horizon() {
  return (
    <svg className="horizon" viewBox="0 -200 1600 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path className="horizon-hills" d="M0 0V-46Q160 -96 330 -52T690 -58T1040 -44T1330 -62T1600 -46V0Z" />
      <g className="horizon-temple">
        <path d="M430 0V-20H1010V0ZM470 -20L478 -29H962L970 -20Z" />
        <FarTower x={510} h={84} w={15} /><FarTower x={930} h={84} w={15} />
        <FarTower x={626} h={134} w={20} /><FarTower x={814} h={134} w={20} /><FarTower x={720} h={184} w={26} />
        <path d="M560 0V-42H880V0ZM550 -42L566 -54H874L890 -42ZM690 -54L720 -78L750 -54Z" />
        <path className="horizon-lit" d={Array.from({ length: 30 }, (_, i) => `M${448 + i * 19} -3V-15h7V-3Z`).join("")} />
        {[[60, 74], [104, 92], [190, 66], [316, 98], [360, 78], [1070, 88], [1130, 70], [1240, 96], [1290, 76], [1420, 90], [1530, 68]].map(([x, h]) => <FarPalm key={x} x={x} h={h} />)}
        <path d="M0 0V-9Q12 -20 24 -10Q34 -24 50 -11Q70 -22 84 -9Q100 -20 120 -9Q150 -18 170 -8H240Q258 -22 276 -10Q296 -24 312 -9Q340 -20 366 -8H1060Q1084 -24 1100 -10Q1122 -22 1140 -9H1210Q1230 -24 1254 -10Q1280 -22 1300 -9Q1330 -18 1350 -8H1410Q1430 -24 1450 -10Q1480 -20 1500 -9Q1540 -22 1570 -9L1600 -8V0Z" />
      </g>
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

/** Reeds and lotuses along the pond nearest the reader. */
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
          <g className="reed" style={{ animationDelay: `${-i * 0.6}s` }} stroke="#7a4f8f">
            <path d="M0 4V-30" stroke="#547f3d" strokeWidth="4" />
            <path d="M0 -26Q-34 -28 -34 -52Q-16 -50 -8 -38Q-22 -56 -12 -72Q0 -62 0 -48Q0 -62 12 -72Q22 -56 8 -38Q16 -50 34 -52Q34 -28 0 -26Z" fill={["#dccdf5", "#fff3cd", "#c9e8f7"][i % 3]} />
            <path d="M0 -26Q-15 -46 0 -70Q15 -46 0 -26Z" fill="#fffaf2" /><path d="M0 -30V-60M-5 -36Q-8 -48 -2 -60M5 -36Q8 -48 2 -60M-14 -34Q-24 -40 -28 -48M14 -34Q24 -40 28 -48" fill="none" opacity=".45" />
            <path d="M-6 -29Q0 -36 6 -29Z" fill="#e6b550" />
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
