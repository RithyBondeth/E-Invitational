import type { Language } from "@/lib/invitation-data";
import {
  ALT_RIVER_ROUTE,
  LOCAL_ROADS,
  MAP_PLACES,
  MAP_VIEW,
  PRIMARY_ROADS,
  RECOMMENDED_ROUTE,
  SIEM_REAP_RIVER,
} from "@/lib/siem-reap-map";

const INK = "#3F2E18";

/** Decorative Cambodian Sugar Palm (ដើមត្នោត) + tropical garden tree cluster. */
function TreeCluster({ x, y, scale = 1, palm = false }: { x: number; y: number; scale?: number; palm?: boolean }) {
  if (palm) {
    return (
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse cx="1" cy="7" rx="11" ry="2.8" fill="#6F8246" opacity=".24" />
        <path d="M-1.5 6Q-3 -6 0 -20H2Q0 -6 1.5 6Z" fill="#8B683F" stroke="#5A3F20" strokeWidth=".6" />
        {[-150, -110, -70, -30, 10, 50, 90, 130].map((a) => (
          <path
            key={a}
            transform={`translate(1 -20) rotate(${a})`}
            d="M0 0Q5 -4 11 -1Q5 2 0 0Z"
            fill="#6D9844"
            stroke="#3E5D22"
            strokeWidth=".5"
          />
        ))}
        <circle cx="-1" cy="-18" r="1.6" fill="#5A3F20" />
        <circle cx="2.6" cy="-17.5" r="1.5" fill="#5A3F20" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="1" cy="7" rx="13" ry="3.2" fill="#6F8246" opacity=".25" />
      <path d="M-4 6V-2M5 6V0" stroke="#7B5B36" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="-4" cy="-6" r="7.5" fill="#8FB359" stroke="#4F6D2A" strokeWidth=".9" />
      <circle cx="5" cy="-4" r="6.2" fill="#A6C66C" stroke="#4F6D2A" strokeWidth=".9" />
      <circle cx="-6" cy="-8" r="2.2" fill="#C9DF96" />
    </g>
  );
}

/** Miniature 5-tower Angkor Wat silhouette at the north end of Charles de Gaulle Ave. */
function AngkorNorthBadge({ x, y, isKm }: { x: number; y: number; isKm: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="-88"
        y="-24"
        width="176"
        height="52"
        rx="26"
        fill="#FFFDF6"
        stroke="#B88E37"
        strokeWidth="1.6"
      />
      {/* Five iconic Angkor Wat lotus-bud Prasat towers */}
      <g transform="translate(-52 14)" stroke={INK} strokeWidth=".72" strokeLinejoin="round">
        <path d="M-21 0H21V-4.5H-21Z" fill="#D5B075" />
        <path d="M-17 -4.5H17V-8H-17Z" fill="#DFBE86" />
        <path d="M-19 -4.5L-16.5 -14L-14 -4.5Z" fill="#E3C38D" />
        <path d="M14 -4.5L16.5 -14L19 -4.5Z" fill="#E3C38D" />
        <path d="M-12.5 -8L-9.5 -20L-6.5 -8Z" fill="#E8C680" />
        <path d="M6.5 -8L9.5 -20L12.5 -8Z" fill="#E8C680" />
        <path d="M-5 -8L0 -28L5 -8Z" fill="#F0C15A" />
        <path d="M0 -28V-30.5" stroke="#B88E37" strokeWidth="1" strokeLinecap="round" />
      </g>
      <text
        x="16"
        y="-2"
        textAnchor="middle"
        fill="#8C661C"
        fontSize={isKm ? "12.5" : "11.5"}
        fontWeight="700"
      >
        {isKm ? "↑ ទៅប្រាសាទអង្គរវត្ត" : "↑ To Angkor Wat"}
      </text>
      <text x="16" y="15" textAnchor="middle" fill="#5D4728" fontSize="10.5" fontWeight="500">
        {isKm ? "Angkor Wat" : "ប្រាសាទអង្គរវត្ត"}
      </text>
    </g>
  );
}

/** Cartoon Traditional Khmer Pagoda icon for Wat Thmei with golden Chofa roof horns. */
function PagodaLandmark({ x, y, isKm }: { x: number; y: number; isKm: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="12" rx="28" ry="4.2" fill="#5C6B3C" opacity=".22" />
      <g stroke={INK} strokeWidth=".85" strokeLinejoin="round">
        <path d="M-21 11H21V8H-21Z" fill="#D9B77B" />
        <rect x="-18" y="-4" width="36" height="12" rx="1" fill="#FFF5DC" />
        <path d="M-11 8V-1H-6V8ZM-2.5 8V-2H2.5V8ZM6 8V-1H11V8Z" fill="#B57B3E" />
        <path d="M-25 -4L-14 -15H14L25 -4Z" fill="#C95940" />
        <path d="M-16 -15L0 -27L16 -15Z" fill="#E59237" />
        {/* Golden Khmer pediment & sweeping Chofa sky-hook finials (ជហ្វា) */}
        <path d="M-7 -15L0 -23L7 -15Z" fill="#F4D072" />
        <path d="M-25 -4Q-29 -6 -29 -12M25 -4Q29 -6 29 -12M-16 -15Q-19 -17 -19 -21M16 -15Q19 -17 19 -21M0 -27V-34" fill="none" stroke="#D9A338" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <text y="29" textAnchor="middle" className="cartoon-landmark-title">
        {isKm ? "វត្តថ្មី" : "Wat Thmei"}
      </text>
      <text y="43" textAnchor="middle" className="cartoon-landmark-sub">
        {isKm ? "សួនរុក្ខជាតិអង្គរ" : "Botanical Garden"}
      </text>
    </g>
  );
}

/** Cartoon school building for SOS School on SOS Road. */
function SchoolLandmark({ x, y, isKm }: { x: number; y: number; isKm: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="11" rx="24" ry="3.5" fill="#5C6B3C" opacity=".2" />
      <g stroke={INK} strokeWidth=".85" strokeLinejoin="round">
        <rect x="-17" y="-5" width="34" height="15" rx="1.5" fill="#FFF7E4" />
        <path d="M-21 -5L0 -17L21 -5Z" fill="#5E97BD" />
        <rect x="-4" y="1" width="8" height="9" fill="#B98548" />
        <rect x="-13" y="-1" width="5.5" height="5.5" fill="#BDE0F4" />
        <rect x="7.5" y="-1" width="5.5" height="5.5" fill="#BDE0F4" />
        <path d="M0 -17V-25M0 -25L8 -22L0 -19" fill="#E06D53" />
      </g>
      <text y="26" textAnchor="middle" className="cartoon-landmark-title">
        {isKm ? "សាលា SOS" : "SOS School"}
      </text>
    </g>
  );
}

/** Cartoon hospital icon for Kantha Bopha (Jayavarman VII) Hospital. */
function HospitalLandmark({ x, y, isKm }: { x: number; y: number; isKm: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="14" rx="28" ry="4" fill="#5C6B3C" opacity=".22" />
      <g stroke={INK} strokeWidth=".9" strokeLinejoin="round">
        <rect x="-22" y="-8" width="44" height="21" rx="2" fill="#FFFFFF" />
        <rect x="-11" y="-18" width="22" height="11" rx="1.5" fill="#F6F9FC" />
        <path d="M-25 -8H25" stroke="#4D8FB5" strokeWidth="2.4" />
        <rect x="-4.5" y="2" width="9" height="11" fill="#8CC4E4" />
        <rect x="-17" y="-3" width="6" height="6" fill="#D5ECF8" />
        <rect x="11" y="-3" width="6" height="6" fill="#D5ECF8" />
        {/* Medical red cross */}
        <path
          d="M-2 -15.5H2V-13.5H4V-10.5H2V-8.5H-2V-10.5H-4V-13.5H-2Z"
          fill="#D6453D"
          stroke="none"
        />
      </g>
      <text y="-24" textAnchor="middle" className="cartoon-landmark-title">
        {isKm ? "មន្ទីរពេទ្យគន្ធបុប្ផា" : "Kantha Bopha"}
      </text>
      <text y="-38" textAnchor="middle" className="cartoon-landmark-sub">
        {isKm ? "ជ័យវរ្ម័នទី ៧" : "Children's Hospital"}
      </text>
    </g>
  );
}

/** Cartoon Angkor National Museum with traditional Khmer palace roof & colonnade. */
function MuseumLandmark({ x, y, isKm }: { x: number; y: number; isKm: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="12" rx="30" ry="4.2" fill="#5C6B3C" opacity=".2" />
      <g stroke={INK} strokeWidth=".85" strokeLinejoin="round">
        <rect x="-22" y="-4" width="44" height="15" rx="1" fill="#F9E8C4" />
        <path d="M-26 -4L-17 -14H17L26 -4Z" fill="#BC5D3E" />
        <path d="M-11 -14L0 -26L11 -14Z" fill="#E4A742" />
        <path d="M-5 -14L0 -21L5 -14Z" fill="#FFF0B8" />
        <path d="M-26 -4Q-29 -6 -29 -10M26 -4Q29 -6 29 -10M0 -26V-31" fill="none" stroke="#D9A338" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="-4" y="1" width="8" height="10" fill="#7D5832" />
        <path d="M-16 11V-1M-10 11V-1M10 11V-1M16 11V-1" stroke="#9B7344" strokeWidth="1.8" />
      </g>
      <text y="28" textAnchor="middle" className="cartoon-landmark-title">
        {isKm ? "សារមន្ទីរជាតិអង្គរ" : "National Museum"}
      </text>
      <text y="42" textAnchor="middle" className="cartoon-landmark-sub">
        {isKm ? "ជិតព្រះរាជដំណាក់" : "Near Royal Gardens"}
      </text>
    </g>
  );
}

/** Cartoon Apsara Roundabout with miniature golden dancing Apsara & lotus pedestal. */
function ApsaraRoundabout({ x, y, isKm }: { x: number; y: number; isKm: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="25" fill="#D5BA8A" />
      <circle r="21.5" fill="#FFF8E8" stroke="#B69052" strokeWidth="1.5" />
      <circle r="12.5" fill="#B5CE7A" stroke="#6E8B3D" strokeWidth="1" />
      {/* Miniature Golden Khmer Apsara statue atop a lotus plinth */}
      <g stroke={INK} strokeWidth=".65" strokeLinejoin="round" strokeLinecap="round">
        <path d="M-6 5H6L4.5 1H-4.5Z" fill="#C99A45" />
        <path d="M-3.5 1L-2 -7H2L3.5 1Z" fill="#EAB94F" />
        {/* Graceful curved Apsara dance arms */}
        <path d="M-2 -6Q-7 -7 -6 -12M2 -6Q7 -5 8 -10" fill="none" stroke="#D9A338" strokeWidth="1.4" />
        <circle cy="-9.5" r="2" fill="#F7D57E" />
        {/* Tall golden Mokot crown */}
        <path d="M-1.8 -11L0 -18L1.8 -11Z" fill="#FFF0B8" />
      </g>
      <text y="40" textAnchor="middle" className="cartoon-landmark-title">
        {isKm ? "រង្វង់មូលអប្សរា" : "Apsara Circle"}
      </text>
      <text y="54" textAnchor="middle" className="cartoon-landmark-sub">
        {isKm ? "លក់សំបុត្រអង្គរ →" : "Ticket Office →"}
      </text>
    </g>
  );
}

/** Ornate Cambodian bridge with golden Naga-post finials over Siem Reap River. */
function RiverBridge({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-23" y="-12" width="46" height="24" rx="3" fill="#C59D5F" stroke={INK} strokeWidth=".9" />
      <rect x="-25" y="-8.5" width="50" height="17" fill="#FFF9EC" />
      <path d="M-22 -10.5H22M-22 10.5H22" stroke="#8C661C" strokeWidth="2.2" strokeLinecap="round" />
      {/* Four golden Naga bridge-end pillars */}
      {[[-21, -10.5], [21, -10.5], [-21, 10.5], [21, 10.5]].map(([px, py]) => (
        <circle key={`${px},${py}`} cx={px} cy={py} r="2.3" fill="#F2CA6B" stroke="#7A5218" strokeWidth=".7" />
      ))}
    </g>
  );
}

/**
 * The Bride's Residence: traditional Khmer ceremony house + engagement canopy tent
 * flanked by auspicious banana & sugarcane stalks, heart pin, and royal nameplate.
 */
function BridesResidence({ x, y, isKm }: { x: number; y: number; isKm: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Soft warm highlight circle so the destination stands out immediately */}
      <g className="map-venue-halo" style={{ transformOrigin: "0px -16px" }}>
        <circle cy="-16" r="58" fill="#FBE5A2" opacity=".46" />
        <circle cy="-16" r="58" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeDasharray="5 4" />
      </g>

      {/* Ground shadow */}
      <ellipse cx="0" cy="4" rx="50" ry="6.5" fill="#5A6636" opacity=".28" />

      {/* Paired Khmer ceremonial banana & sugarcane greenery flanking the pavilion */}
      <g transform="translate(-45 2)" stroke={INK} strokeWidth=".65" strokeLinejoin="round">
        <path d="M0 0V-14M-3 0Q-8 -9 -10 -15Q-3 -12 0 -8Q3 -13 8 -14Q5 -7 0 -4Z" fill="#6D9844" />
        <path d="M-2 -6H2" stroke="#C84038" strokeWidth="1.5" />
      </g>
      <g transform="translate(42 2)" stroke={INK} strokeWidth=".65" strokeLinejoin="round">
        <path d="M0 0V-14M-3 0Q-7 -9 -8 -14Q-2 -11 0 -7Q3 -13 10 -15Q6 -8 0 -4Z" fill="#6D9844" />
        <path d="M-2 -6H2" stroke="#C84038" strokeWidth="1.5" />
      </g>

      {/* Engagement pastel silk pavilion canopy on the left of the house */}
      <g transform="translate(-25 2)" stroke={INK} strokeWidth=".85" strokeLinejoin="round">
        <path d="M-16 0V-19M16 0V-19" stroke="#9A7223" strokeWidth="1.8" />
        <rect x="-15" y="-19" width="30" height="19" fill="#F7F0FA" opacity=".94" />
        <path d="M-19 -19L-10 -29H10L19 -19Z" fill="#C2B6D6" />
        <path d="M-10 -29L0 -36L10 -29Z" fill="#E8C670" />
        <path d="M-19 -19Q-22 -21 -22 -24M19 -19Q22 -21 22 -24M0 -36V-40" fill="none" stroke="#C99630" strokeWidth="1.2" strokeLinecap="round" />
        {/* Jasmine garland & golden scallop swag */}
        <path d="M-16 -19Q-8 -13 0 -19Q8 -13 16 -19" fill="none" stroke="#B88E37" strokeWidth="1.3" />
        <path d="M-13 -16.5H13" stroke="#FFF9E6" strokeWidth="1.5" strokeDasharray="0 3.2" strokeLinecap="round" />
      </g>

      {/* Traditional raised Khmer house on the right with Chofa roof finials */}
      <g transform="translate(15 2)" stroke={INK} strokeWidth=".9" strokeLinejoin="round">
        <path d="M-18 0V-11M-6 0V-11M6 0V-11M18 0V-11" stroke="#7A5630" strokeWidth="2.6" />
        <rect x="-22" y="-14" width="44" height="3.2" fill="#B28046" />
        <rect x="-20" y="-30" width="40" height="16" fill="#FFF2D2" />
        <rect x="-15" y="-26" width="7" height="9" fill="#8CC4E4" />
        <rect x="8" y="-26" width="7" height="9" fill="#8CC4E4" />
        <rect x="-3.5" y="-27" width="7" height="13" fill="#7C532D" />
        <path d="M-27 -29L-15 -43H15L27 -29Z" fill="#C45C41" />
        <path d="M-13 -40L0 -56L13 -40Z" fill="#D97254" />
        <path d="M-6.5 -41L0 -49L6.5 -41Z" fill="#F5D78E" />
        <path d="M-27 -29Q-31 -31 -31 -36M27 -29Q31 -31 31 -36M0 -56V-63" fill="none" stroke="#D4AF37" strokeWidth="1.7" strokeLinecap="round" />
      </g>

      {/* Crimson & gold heart pin right above the house */}
      <g transform="translate(2 -58)">
        <g className="map-venue-pin" style={{ transformOrigin: "0px 0px" }}>
          <path
            d="M0 0C-6 -11 -16 -16 -16 -27A16 16 0 0 1 16 -27C16 -16 6 -11 0 0Z"
            fill="#C84038"
            stroke="#7A1F1A"
            strokeWidth="1.3"
          />
          <path
            d="M0 -18C-9 -25 -9 -33 -4.2 -33Q-1 -33 0 -29.2Q1 -33 4.2 -33C9 -33 9 -25 0 -18Z"
            fill="#FFF6DA"
          />
        </g>
      </g>

      {/* Prominent royal navy & gold destination banner */}
      <g transform="translate(0 -116)">
        <g className="map-venue-banner" style={{ transformOrigin: "0px 0px" }}>
        <rect
          x="-104"
          y="-24"
          width="208"
          height="46"
          rx="12"
          fill="#1B243B"
          stroke="#E2C278"
          strokeWidth="2"
        />
        <rect
          x="-100"
          y="-20"
          width="200"
          height="38"
          rx="9"
          fill="none"
          stroke="#E2C278"
          strokeOpacity=".4"
          strokeWidth=".9"
        />
        <text
          y="-2"
          textAnchor="middle"
          fill="#FDFED2"
          fontSize={isKm ? "15.5" : "15"}
          fontWeight="700"
        >
          {isKm ? "គេហដ្ឋានខាងស្រី" : "Bride's Residence"}
        </text>
        <text
          y="14"
          textAnchor="middle"
          fill="#E8CA7F"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing=".06em"
        >
          {isKm ? "ទីតាំងប្រារព្ធពិធីភ្ជាប់ពាក្យ" : "CEREMONY VENUE"}
        </text>
        </g>
      </g>
    </g>
  );
}

/** Compass rose in the upper-right corner (rotates into North as the map unfolds). */
function StaticCompass({ x, y, isKm }: { x: number; y: number; isKm: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <circle r="24" fill="#FFFDF5" stroke="#B69052" strokeWidth="1.4" />
      <circle r="19.5" fill="none" stroke="#B69052" strokeWidth=".7" strokeDasharray="2 2.5" />
      <g className="map-compass-dial" style={{ transformOrigin: "0px 0px" }}>
        {[0, 90, 180, 270].map((a) => (
          <path key={a} transform={`rotate(${a + 45})`} d="M0 -13L2.8 0H-2.8Z" fill="#D9BD84" />
        ))}
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M0 -21L4.2 0H0Z" fill={a === 0 ? "#B83B33" : "#8C661C"} />
            <path d="M0 -21L-4.2 0H0Z" fill={a === 0 ? "#E4695E" : "#E2C278"} />
          </g>
        ))}
      </g>
      <circle r="2.4" fill="#FFF6DA" stroke="#8C661C" strokeWidth=".9" />
      <text y="-28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#6B4C14">
        {isKm ? "ជើង · N" : "N"}
      </text>
    </g>
  );
}

/** Crisp pill badge for distance or road callouts. */
function DistanceBadge({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="map-distance" style={{ transformOrigin: "0px 0px" }}>
        <rect x="-28" y="-10" width="56" height="20" rx="10" fill="#FFF7E2" stroke="#C84038" strokeWidth="1.2" />
        <text y="4" textAnchor="middle" fill="#A62E27" fontSize="11" fontWeight="700">
          {text}
        </text>
      </g>
    </g>
  );
}

export function MapIllustration({ lang }: { lang: Language }) {
  const isKm = lang === "km";

  return (
    <svg
      className="cartoon-map-svg"
      viewBox={`0 0 ${MAP_VIEW.width} ${MAP_VIEW.height}`}
      role="img"
      aria-label={
        isKm
          ? "ផែនទីបង្ហាញផ្លូវទៅកាន់គេហដ្ឋានខាងស្រី ខេត្តសៀមរាប"
          : "Illustrated direction map to the Bride's Residence in Siem Reap"
      }
    >
      <defs>
        <marker
          id="route-arrow"
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="4.2"
          markerHeight="4.2"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#C84038" />
        </marker>
      </defs>

      {/* Warm cream parchment background */}
      <rect width={MAP_VIEW.width} height={MAP_VIEW.height} fill="#F8EED8" />

      {/* Soft cartoon greenery neighborhood blocks */}
      <g fill="#E4ECC4" stroke="#C9D69C" strokeWidth="1">
        <rect x="28" y="196" width="136" height="114" rx="14" />
        <rect x="214" y="344" width="184" height="166" rx="16" />
        <rect x="214" y="142" width="180" height="164" rx="16" />
        <rect x="30" y="562" width="134" height="112" rx="14" />
        <rect x="524" y="190" width="124" height="116" rx="14" />
        <rect x="492" y="564" width="152" height="108" rx="14" />
      </g>

      {/* Decorative Cambodian Sugar Palms (ដើមត្នោត) & tropical garden trees */}
      <TreeCluster x={50} y={214} scale={0.95} palm />
      <TreeCluster x={144} y={218} scale={0.84} />
      <TreeCluster x={244} y={178} scale={0.95} palm />
      <TreeCluster x={248} y={474} scale={0.9} />
      <TreeCluster x={372} y={368} scale={0.9} palm />
      <TreeCluster x={562} y={228} scale={1} palm />
      <TreeCluster x={614} y={272} scale={0.85} />
      <TreeCluster x={528} y={638} scale={0.92} palm />

      {/* Siem Reap River with gentle floating Cambodian lotus blossoms */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={SIEM_REAP_RIVER} stroke="#5B98B8" strokeWidth="32" />
        <path d={SIEM_REAP_RIVER} stroke="#92CCE8" strokeWidth="26" />
        <path d={SIEM_REAP_RIVER} stroke="#CBEAF8" strokeWidth="4" strokeDasharray="16 20" />
      </g>
      {/* Delicate floating lotus pads & blossoms along Siem Reap River */}
      {[[472, 234], [442, 412], [418, 594]].map(([lx, ly]) => (
        <g key={`${lx},${ly}`} transform={`translate(${lx} ${ly})`}>
          <ellipse rx="7" ry="3.5" fill="#6F9A4E" stroke="#3F5E25" strokeWidth=".6" />
          <path d="M-4 -1Q0 -6 4 -1Q0 1 -4 -1Z" fill="#F6D5E4" stroke="#9B567C" strokeWidth=".5" />
          <circle cy="-1.5" r="1.1" fill="#F3C451" />
        </g>
      ))}

      {/* Road casings (warm tan outlines) */}
      <g fill="none" stroke="#B69052" strokeLinecap="round" strokeLinejoin="round">
        <path d={LOCAL_ROADS.apsaraRoad} strokeWidth="13" />
        <path d={LOCAL_ROADS.eastRiverRoad} strokeWidth="11" />
        <path d={LOCAL_ROADS.westRiverRoad} strokeWidth="13" />
        <path d={LOCAL_ROADS.venueLaneEW} strokeWidth="12" />
        <path d={LOCAL_ROADS.venueStreetNS} strokeWidth="14" />
        <path d={LOCAL_ROADS.sosRoad} strokeWidth="17" />
        <path d={PRIMARY_ROADS.hospitalAccess} strokeWidth="15" />
        <path d={PRIMARY_ROADS.street60} strokeWidth="22" />
        <path d={PRIMARY_ROADS.charlesDeGaulle} strokeWidth="24" />
        <path d={PRIMARY_ROADS.nationalRoad6} strokeWidth="24" />
      </g>

      {/* Road surfaces (crisp warm ivory) */}
      <g fill="none" stroke="#FFFDF7" strokeLinecap="round" strokeLinejoin="round">
        <path d={LOCAL_ROADS.apsaraRoad} strokeWidth="9" />
        <path d={LOCAL_ROADS.eastRiverRoad} strokeWidth="7.5" />
        <path d={LOCAL_ROADS.westRiverRoad} strokeWidth="9" />
        <path d={LOCAL_ROADS.venueLaneEW} strokeWidth="8.4" />
        <path d={LOCAL_ROADS.venueStreetNS} strokeWidth="10" />
        <path d={LOCAL_ROADS.sosRoad} strokeWidth="12.5" />
        <path d={PRIMARY_ROADS.hospitalAccess} strokeWidth="10.5" />
        <path d={PRIMARY_ROADS.street60} strokeWidth="17" />
        <path d={PRIMARY_ROADS.charlesDeGaulle} strokeWidth="18.5" />
        <path d={PRIMARY_ROADS.nationalRoad6} strokeWidth="18.5" />
      </g>

      {/* Subtle boulevard centerlines */}
      <g fill="none" stroke="#E5CFA3" strokeWidth="1.4" strokeDasharray="7 8">
        <path d="M 28 692 H 652" />
        <path d="M 206 535 H 566" />
      </g>

      {/* Bridges over Siem Reap River */}
      <RiverBridge x={MAP_PLACES.sosBridge.x} y={MAP_PLACES.sosBridge.y} />
      <RiverBridge x={MAP_PLACES.street60Bridge.x} y={MAP_PLACES.street60Bridge.y} />

      {/* Alternate Riverfront route (dotted orange-gold) */}
      <path
        d={ALT_RIVER_ROUTE}
        fill="none"
        stroke="#D4882A"
        strokeWidth="3"
        strokeDasharray="5 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Primary Recommended Route: subtle faint guide + scroll-drawn live golden-crimson journey trace */}
      <path
        d={RECOMMENDED_ROUTE}
        fill="none"
        stroke="#C84038"
        strokeOpacity=".22"
        strokeWidth="4"
        strokeDasharray="10 7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="map-route-glow"
        d={RECOMMENDED_ROUTE}
        pathLength={1}
        fill="none"
        stroke="#F0C869"
        strokeOpacity=".68"
        strokeWidth="9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="map-route-trace"
        d={RECOMMENDED_ROUTE}
        pathLength={1}
        fill="none"
        stroke="#C84038"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        markerEnd="url(#route-arrow)"
      />
      {/* Route directional chevron arrows placed cleanly along each leg */}
      <g fill="#C84038">
        <g transform="translate(188 612) rotate(-90)"><path className="map-chevron" d="M-5 -4.5L5 0L-5 4.5L-2.5 0Z" /></g>
        <g transform="translate(188 492) rotate(-90)"><path className="map-chevron" d="M-5 -4.5L5 0L-5 4.5L-2.5 0Z" /></g>
        <g transform="translate(188 366) rotate(-90)"><path className="map-chevron" d="M-5 -4.5L5 0L-5 4.5L-2.5 0Z" /></g>
        <g transform="translate(284 325)"><path className="map-chevron" d="M-5 -4.5L5 0L-5 4.5L-2.5 0Z" /></g>
        <g transform="translate(416 280) rotate(-90)"><path className="map-chevron" d="M-5 -4.5L5 0L-5 4.5L-2.5 0Z" /></g>
      </g>

      {/* Crisp bridge labels drawn cleanly above bridge parapets */}
      <text
        x={MAP_PLACES.sosBridge.x + 8}
        y={MAP_PLACES.sosBridge.y - 22}
        textAnchor="middle"
        className="cartoon-landmark-sub"
        fontWeight="700"
      >
        {isKm ? "ស្ពាន" : "Bridge"}
      </text>
      <text
        x={MAP_PLACES.street60Bridge.x + 22}
        y={MAP_PLACES.street60Bridge.y - 22}
        textAnchor="middle"
        className="cartoon-landmark-sub"
        fontWeight="700"
      >
        {isKm ? "ស្ពានផ្លូវ ៦០ម" : "St 60 Bridge"}
      </text>

      {/* Distance helper pills along the turns */}
      <DistanceBadge x={188} y={444} text="~800m" />
      <DistanceBadge x={346} y={325} text="~600m" />
      <DistanceBadge x={374} y={266} text="~200m" />

      {/* Road Labels (horizontal & high-contrast for effortless reading) */}
      {/* Charles de Gaulle / Preah Sihanouk Ave */}
      <g transform="translate(92 384)">
        <rect x="-72" y="-20" width="144" height="40" rx="8" fill="#FFFDF6" stroke="#B69052" strokeWidth="1.1" />
        <path d="M 72 0 H 82" stroke="#B69052" strokeWidth="1.4" />
        <text y="-3" textAnchor="middle" className="cartoon-road-title">
          {isKm ? "ផ្លូវ ឆាលដឺហ្គោល" : "Charles de Gaulle"}
        </text>
        <text y="12" textAnchor="middle" className="cartoon-road-sub">
          {isKm ? "រុក្ខវិថី ព្រះសីហនុ" : "Preah Sihanouk Ave"}
        </text>
      </g>

      {/* SOS Road */}
      <text x="262" y="308" textAnchor="middle" className="cartoon-road-inline">
        {isKm ? "ផ្លូវ SOS" : "SOS Road"}
      </text>

      {/* Street 60 / Road 60m */}
      <text x="310" y="560" textAnchor="middle" className="cartoon-road-inline">
        {isKm ? "ផ្លូវ ៦០ ម៉ែត្រ (Street 60)" : "Street 60 (Road 60m)"}
      </text>

      {/* 20 Ousaphear / River Road */}
      <g transform="translate(414 440)">
        <path d="M 4 4 H 18" stroke="#8C661C" strokeWidth="1.2" />
        <text textAnchor="end" className="cartoon-road-sub" fontWeight="700">
          {isKm ? "ផ្លូវមាត់ស្ទឹង" : "River Road"}
        </text>
        <text y="14" textAnchor="end" className="cartoon-road-sub">
          {isKm ? "(ផ្លូវ ២០ ឧសភា)" : "(20 Ousaphear St)"}
        </text>
      </g>

      {/* Siem Reap River label */}
      <g transform="translate(546 416)">
        <rect x="-58" y="-17" width="116" height="34" rx="17" fill="#E6F5FC" stroke="#5B98B8" strokeWidth="1.1" />
        <text y="-2" textAnchor="middle" fill="#235D7E" fontSize="12" fontWeight="700">
          {isKm ? "ស្ទឹងសៀមរាប" : "Siem Reap River"}
        </text>
        <text y="11" textAnchor="middle" fill="#3A7799" fontSize="9.5" fontWeight="600">
          {isKm ? "Siem Reap River" : "ស្ទឹងសៀមរាប"}
        </text>
      </g>

      {/* National Road 6 */}
      <text x="218" y="724" textAnchor="middle" className="cartoon-road-inline">
        {isKm ? "← ផ្លូវជាតិលេខ ៦ (National Road 6) →" : "← National Road 6 (ផ្លូវជាតិលេខ ៦) →"}
      </text>

      {/* Cartoon Landmarks */}
      <AngkorNorthBadge x={MAP_PLACES.angkorNorth.x} y={MAP_PLACES.angkorNorth.y} isKm={isKm} />
      <PagodaLandmark x={MAP_PLACES.watThmei.x} y={MAP_PLACES.watThmei.y} isKm={isKm} />
      <SchoolLandmark x={MAP_PLACES.sosSchool.x} y={MAP_PLACES.sosSchool.y} isKm={isKm} />
      <HospitalLandmark x={MAP_PLACES.kanthaBopha.x} y={MAP_PLACES.kanthaBopha.y} isKm={isKm} />
      <ApsaraRoundabout
        x={MAP_PLACES.apsaraRoundabout.x}
        y={MAP_PLACES.apsaraRoundabout.y}
        isKm={isKm}
      />
      <MuseumLandmark x={MAP_PLACES.nationalMuseum.x} y={MAP_PLACES.nationalMuseum.y} isKm={isKm} />

      {/* Bride's Residence Hero Pin & House */}
      <BridesResidence x={MAP_PLACES.venue.x} y={MAP_PLACES.venue.y} isKm={isKm} />

      {/* Static Compass */}
      <StaticCompass x={MAP_PLACES.compass.x} y={MAP_PLACES.compass.y} isKm={isKm} />

      {/* Decorative double inner border */}
      <rect
        x="8"
        y="8"
        width={MAP_VIEW.width - 16}
        height={MAP_VIEW.height - 16}
        fill="none"
        stroke="#C79A3F"
        strokeWidth="2"
      />
      <rect
        x="14"
        y="14"
        width={MAP_VIEW.width - 28}
        height={MAP_VIEW.height - 28}
        fill="none"
        stroke="#C79A3F"
        strokeOpacity=".45"
        strokeWidth="1"
      />
    </svg>
  );
}
