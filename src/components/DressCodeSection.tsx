"use client";

import { useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  INVITATION_DATA,
  type DressCodeColor,
  type Language,
} from "@/lib/invitation-data";
import {
  easeBack,
  easeInOut,
  easeOut,
  mix,
  part,
  usePinned,
  useScene,
} from "@/lib/scroll-scene";
import { ChanFlower } from "./KhmerOrnaments";
import { Petals, type PetalsHandle } from "./Petals";
import { Words } from "./Words";

const EASE_SILK = [0.22, 1, 0.36, 1] as const;
const INK = "#4d3322";

/**
 * Painterly Cambodian ceremonial couple in traditional Khmer engagement attire
 * crafted in the exact illustration language of MorningArt.tsx (using shared
 * ArtTextures weaves #tx-brocade, #tx-lace, #tx-round, #tx-fall, #tx-face, #tx-gold).
 * Garments transition smoothly into whichever pastel silk swatch the guest chooses.
 */
function KhmerAttirePreview({ color }: { color: DressCodeColor }) {
  const fillStyle = {
    transition: "fill 560ms cubic-bezier(0.22, 1, 0.36, 1)",
  } as const;

  return (
    <svg
      viewBox="-125 -158 250 182"
      className="atelier-couple-svg"
      role="img"
      aria-label={`Traditional Cambodian engagement attire preview in ${color.nameEn}`}
    >
      {/* Ornate Angkorian Khmer Kbach flame-arch (ក្លោងទ្វារប្រាសាទ) behind the couple */}
      <g aria-hidden="true">
        {/* Soft colored silk spotlight aura behind the couple */}
        <ellipse
          cx="0"
          cy="-68"
          rx="72"
          ry="68"
          fill={color.hex}
          opacity="0.17"
          style={fillStyle}
        />
        {/* Sculpted outer gold Khmer ogee temple arch with lotus crown spire */}
        <path
          d="M-88 6V-80C-88 -118 -46 -136 -14 -144C-5 -146 -2 -150 0 -156C2 -150 5 -146 14 -144C46 -136 88 -118 88 -80V6"
          fill="none"
          stroke="url(#tx-gold)"
          strokeWidth="1.8"
          opacity="0.82"
        />
        <path
          d="M-81 6V-79C-81 -112 -42 -129 -12 -136C-4 -138 -1.5 -142 0 -147C1.5 -142 4 -138 12 -136C42 -129 81 -112 81 -79V6"
          fill="none"
          stroke={color.hex}
          strokeWidth="0.95"
          strokeDasharray="2.5 3.2"
          opacity="0.8"
          style={{ transition: "stroke 560ms cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
        {/* Symmetrical Khmer Kbach vine curls & golden lotus finial at arch apex */}
        <path
          d="M0 -156L-4.2 -147L0 -143L4.2 -147Z"
          fill="url(#tx-gold)"
          opacity="0.92"
        />
        <path
          d="M-88 -80Q-98 -82 -99 -93M88 -80Q98 -82 99 -93M-56 -128Q-64 -138 -56 -144M56 -128Q64 -138 56 -144"
          fill="none"
          stroke="#e2c278"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Column bases with carved lotus collars */}
        <path
          d="M-93 6H-83V-2H-93ZM83 6H93V-2H83Z"
          fill="url(#tx-gold)"
          opacity="0.72"
        />
        {/* Delicate floating golden Phka Chan star between the couple */}
        <g transform="translate(0 -116)" opacity="0.82">
          <path d="M0 -8L2.2 -2.2L8 0L2.2 2.2L0 8L-2.2 2.2L-8 0L-2.2 -2.2Z" fill="#f6db8d" />
          <circle r="2" fill="#fff8dc" />
        </g>
      </g>

      {/* Stepped golden Khmer lotus dais with flanking ceremonial lotus blooms */}
      <g aria-hidden="true">
        <ellipse cx="0" cy="5" rx="88" ry="11.5" fill="#091020" opacity="0.52" />
        <ellipse
          cx="0"
          cy="2"
          rx="79"
          ry="8.8"
          fill={color.deepHex}
          opacity="0.3"
          style={fillStyle}
        />
        <path
          d="M-84 6H84M-72 9.5H72"
          stroke="url(#tx-gold)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.84"
        />
        {/* Flanking lotus sprays on the dais */}
        {[-76, 76].map((lx) => (
          <g key={lx} transform={`translate(${lx} 3) scale(${lx < 0 ? 1 : -1} 1)`}>
            <path d="M0 0Q-8 -4 -10 -12Q-3 -10 0 -4Q3 -12 8 -14Q7 -5 0 0Z" fill={color.hex} opacity="0.85" style={fillStyle} />
            <path d="M-2 -1Q-5 -9 -1 -15Q3 -9 0 -1Z" fill="#fff6da" opacity="0.9" />
            <circle cx="-1" cy="-2" r="1.4" fill="#e9b94f" />
          </g>
        ))}
      </g>

      {/* LEFT FIGURE — Gentleman in Khmer Ceremonial Av Thom & Sampot Chong Kben */}
      <g
        transform="translate(-36 0) scale(1.16)"
        stroke={INK}
        strokeWidth=".72"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <ellipse cx="1" cy="1" rx="16" ry="3.2" fill="#091020" opacity=".26" stroke="none" />
        {/* Golden ceremonial shoes */}
        <path d="M-6 -3L-9 1H-2V-4ZM5 -4V1H12L8 -3Z" fill="url(#tx-gold)" />
        {/* Crisp ivory silk stockings */}
        <path d="M-9 -24L-7.6 -3H-2.4L-2 -24ZM9 -24L7.6 -3H2.4L2 -24Z" fill="#fffaf0" />
        <path d="M-9 -24L-7.6 -3H-2.4L-2 -24ZM9 -24L7.6 -3H2.4L2 -24Z" fill="url(#tx-round)" stroke="none" />
        {/* Woven brocade Sampot Chong Kben */}
        <path
          d="M-11 -46H11Q14.6 -34 12 -22Q8 -17 2 -20L0 -30L-2 -20Q-8 -17 -12 -22Q-14.6 -34 -11 -46Z"
          fill={color.manBottom}
          style={fillStyle}
        />
        <path
          d="M-11 -46H11Q14.6 -34 12 -22Q8 -17 2 -20L0 -30L-2 -20Q-8 -17 -12 -22Q-14.6 -34 -11 -46Z"
          fill="url(#tx-brocade)"
          stroke="none"
          opacity="0.85"
        />
        <path
          d="M-11 -46H11Q14.6 -34 12 -22Q8 -17 2 -20L0 -30L-2 -20Q-8 -17 -12 -22Q-14.6 -34 -11 -46Z"
          fill="url(#tx-round)"
          stroke="none"
        />
        {/* Golden silk folds & trim */}
        <path
          d="M-12.2 -23.4Q-8 -18.6 -2.2 -21.4M12.2 -23.4Q8 -18.6 2.2 -21.4"
          stroke="#f1cb74"
          strokeWidth="1.4"
          fill="none"
        />
        <path d="M-2.4 -43H2.4Q3.6 -33 0 -26Q-3.6 -33 -2.4 -43Z" fill={color.manBottom} style={fillStyle} />
        <path d="M-2.4 -43H2.4Q3.6 -33 0 -26Q-3.6 -33 -2.4 -43Z" fill="url(#tx-brocade)" stroke="none" />
        {/* Ornate gold waist belt & royal Khmer diamond buckle (ក្បាលខ្សែក្រវាត់) */}
        <path d="M-11.4 -47H11.4V-42.6H-11.4Z" fill="url(#tx-gold)" />
        <path d="M-9.2 -44.8H9.2" stroke="#8c5a16" strokeWidth=".85" strokeDasharray="0 2.5" />
        <path d="M0 -48L3.6 -44.8L0 -41.6L-3.6 -44.8Z" fill="#fff2be" stroke="#8c5a16" strokeWidth=".55" />

        {/* Neck */}
        <path d="M-4 -80H4V-70H-4Z" fill="#d9a47a" />
        <path d="M-4 -79Q0 -74.6 4 -79V-76Q0 -72.4 -4 -76Z" fill="#6b2f18" opacity=".28" stroke="none" />

        {/* High-collar Khmer Av Thom Silk Jacket in Selected Dress Code Pastel */}
        <path
          d="M-12.6 -68Q-11 -72.4 -4.6 -73.2Q0 -70.6 4.6 -73.2Q11 -72.4 12.6 -68L10.8 -56L11.2 -46H-11.2L-10.8 -56Z"
          fill={color.manTop}
          style={fillStyle}
        />
        <path
          d="M-12.6 -68Q-11 -72.4 -4.6 -73.2Q0 -70.6 4.6 -73.2Q11 -72.4 12.6 -68L10.8 -56L11.2 -46H-11.2L-10.8 -56Z"
          fill="url(#tx-round)"
          stroke="none"
        />
        {/* Mandarin standing collar with gold piping + 4 gold ceremonial buttons */}
        <path d="M-4.6 -73.6Q0 -70.8 4.6 -73.6L4.4 -76.8Q0 -74 -4.4 -76.8Z" fill={color.manTop} style={fillStyle} />
        <path d="M-4.4 -76.1Q0 -73.4 4.4 -76.1" stroke="#e2b859" strokeWidth=".75" fill="none" />
        <path d="M0 -71V-47.4" stroke="#b98a2e" strokeWidth=".85" fill="none" />
        {[-68, -63, -58, -53].map((y) => (
          <circle key={y} cy={y} r="1.15" fill="#f3cf6e" strokeWidth=".4" />
        ))}
        {/* Golden Khmer lapel brooch & silk pocket square accent */}
        <path d="M4.2 -64.5L7.6 -64.5L6.8 -66.8L5 -66.5Z" fill="#fff8dc" stroke="#b98a2e" strokeWidth=".45" />
        <circle cx="-5.6" cy="-66" r="1.2" fill="#f5d788" stroke="#8c5a16" strokeWidth=".4" />

        {/* Head & warm smiling portrait */}
        <circle cx="-8.8" cy="-85.4" r="1.6" fill="#d9a47a" />
        <circle cx="8.8" cy="-85.4" r="1.6" fill="#d9a47a" />
        <path d="M-8.6 -88Q-8.8 -96 0 -96Q8.8 -96 8.6 -88Q8.6 -80.6 3.4 -77.6Q0 -76 -3.4 -77.6Q-8.6 -80.6 -8.6 -88Z" fill="#d9a47a" />
        <path d="M-8.6 -88Q-8.8 -96 0 -96Q8.8 -96 8.6 -88Q8.6 -80.6 3.4 -77.6Q0 -76 -3.4 -77.6Q-8.6 -80.6 -8.6 -88Z" fill="url(#tx-face)" stroke="none" />
        <circle cx="-4.8" cy="-82.6" r="1.9" fill="#d9583f" opacity=".22" stroke="none" />
        <circle cx="4.8" cy="-82.6" r="1.9" fill="#d9583f" opacity=".22" stroke="none" />
        <path d="M-9.2 -86Q-10.4 -98 1 -98Q10.4 -97 9.2 -86Q8.2 -91.4 3 -92Q-5 -90.6 -7.4 -92Q-9 -90 -9.2 -86Z" fill="#241a15" />
        <path d="M-6.6 -93Q-3.6 -96.4 .8 -96.4M4 -96Q7 -94.4 7.8 -91" stroke="#8a6a58" strokeWidth=".55" opacity=".8" fill="none" />
        {/* Warm eyes & smile */}
        <path d="M-5.4 -88.6q1.6 -1.2 3.2 -.3M2.2 -88.9q1.6 -1 3.2 .3" stroke="#241a15" strokeWidth=".78" fill="none" />
        <path d="M-5 -85.8q1.4 1.3 2.9 .1M2.1 -85.7q1.4 1.2 2.9 -.1" stroke="#241a15" strokeWidth=".9" fill="none" />
        <path d="M-2 -80.7Q0 -79.1 2 -80.7" stroke="#7d4332" strokeWidth=".7" fill="none" />

        {/* Graceful Sampeah greeting hands */}
        <path d="M-11 -67L-12.4 -56L-1.4 -63.5M11 -67L12.4 -56L1.4 -63.5" stroke={INK} strokeWidth="5.2" fill="none" />
        <path d="M-11 -67L-12.4 -56L-1.4 -63.5M11 -67L12.4 -56L1.4 -63.5" stroke="#d9a47a" strokeWidth="3.9" fill="none" />
        <path d="M-11 -67.5L-12.6 -58M11 -67.5L12.6 -58" stroke={INK} strokeWidth="7" fill="none" />
        <path
          d="M-11 -67.5L-12.6 -58M11 -67.5L12.6 -58"
          stroke={color.manTop}
          strokeWidth="5.8"
          fill="none"
          style={{ transition: "stroke 560ms cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
        <path d="M-2.5 -62Q-2.9 -70 0 -74.6V-61ZM2.5 -62Q2.9 -70 0 -74.6V-61Z" fill="#d9a47a" />
      </g>

      {/* RIGHT FIGURE — Lady in Khmer Embroidered Lace Av Pak, Draped Silk Sbai & Sampot Hol */}
      <g
        transform="translate(36 0) scale(1.16)"
        stroke={INK}
        strokeWidth=".72"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <ellipse cx="1" cy="1" rx="16.5" ry="3.2" fill="#091020" opacity=".26" stroke="none" />
        {/* Golden slippers */}
        <path d="M-6 -3L-9 1H-2V-4ZM5 -4V1H12L8 -3Z" fill="url(#tx-gold)" />

        {/* Woven Khmer Sampot Hol / Phamuong Skirt */}
        <path
          d="M-11 -48Q-13 -38 -12.6 -26L-14 -3Q0 2 14 -3L12.6 -26Q13 -38 11 -48Z"
          fill={color.womanSkirt}
          style={fillStyle}
        />
        <path
          d="M-11 -48Q-13 -38 -12.6 -26L-14 -3Q0 2 14 -3L12.6 -26Q13 -38 11 -48Z"
          fill="url(#tx-brocade)"
          stroke="none"
          opacity="0.9"
        />
        <path
          d="M-11 -48Q-13 -38 -12.6 -26L-14 -3Q0 2 14 -3L12.6 -26Q13 -38 11 -48Z"
          fill="url(#tx-round)"
          stroke="none"
        />
        {/* Traditional golden Khmer embroidered bottom hem */}
        <path d="M-13.4 -12Q0 -7 13.4 -12L14 -3Q0 2 -14 -3Z" fill="#e6b550" />
        <path d="M-13.4 -12Q0 -7 13.4 -12L14 -3Q0 2 -14 -3Z" fill="url(#tx-fall)" stroke="none" />
        <path
          d="M-12.6 -6.6l2.5 -3.4 2.6 4.4 2.6 -3.6 2.5 4 2.5 -3.8 2.6 4 2.5 -4.2 2.6 3.6 2.4 -4"
          stroke="#8c4a1c"
          strokeWidth=".8"
          fill="none"
        />
        {/* Pleated center fold panel */}
        <path d="M1 -47Q-1.6 -26 .6 -4L6.4 -4.6Q4 -26 6 -47Z" fill={color.womanSkirt} style={fillStyle} />
        <path d="M2.6 -46Q.6 -26 2.4 -4.4M4.4 -46Q2.4 -26 4.4 -4.6" stroke="#f1cb74" strokeWidth=".85" fill="none" />
        {/* Golden belt (Khsae Kravat) with royal Khmer diamond clasp */}
        <path d="M-11.3 -48.6H11.3V-44.8H-11.3Z" fill="url(#tx-gold)" />
        <path d="M-9 -46.7H9" stroke="#8c5a16" strokeWidth=".9" strokeDasharray="0 2.6" />
        <path d="M0 -49.4L3.2 -46.7L0 -44L-3.2 -46.7Z" fill="#fff2be" stroke="#8c5a16" strokeWidth=".55" />

        {/* Neck */}
        <path d="M-4 -80H4V-70H-4Z" fill="#e2b189" />
        <path d="M-4 -79Q0 -74.6 4 -79V-76Q0 -72.4 -4 -76Z" fill="#6b2f18" opacity=".26" stroke="none" />

        {/* Embroidered Lace Av Pak Blouse in Selected Pastel */}
        <path
          d="M-12.4 -68Q-11 -72 -4.6 -73Q0 -70.6 4.6 -73Q11 -72 12.4 -68L10.6 -56L11 -46H-11L-10.6 -56Z"
          fill={color.womanTop}
          style={fillStyle}
        />
        <path
          d="M-12.4 -68Q-11 -72 -4.6 -73Q0 -70.6 4.6 -73Q11 -72 12.4 -68L10.6 -56L11 -46H-11L-10.6 -56Z"
          fill="url(#tx-lace)"
          stroke="none"
        />
        <path
          d="M-12.4 -68Q-11 -72 -4.6 -73Q0 -70.6 4.6 -73Q11 -72 12.4 -68L10.6 -56L11 -46H-11L-10.6 -56Z"
          fill="url(#tx-round)"
          stroke="none"
        />
        {/* Draped Khmer Silk Sbai Sash with golden shoulder brooch (ម្ជុលខ្ទាស់មាស) */}
        <path
          d="M-11.6 -70.6Q2 -62 11 -48.4L5.6 -46Q-4 -58 -12.4 -62.6Z"
          fill={color.womanSash}
          style={fillStyle}
        />
        <path
          d="M-11.6 -70.6Q2 -62 11 -48.4L5.6 -46Q-4 -58 -12.4 -62.6Z"
          fill="url(#tx-brocade)"
          stroke="none"
          opacity="0.65"
        />
        <path d="M-11.8 -68.4Q1 -60 9.6 -47.6M-12 -65.4Q-1 -58 7.4 -46.6" stroke="#d3a24a" strokeWidth=".8" fill="none" />
        <circle cx="-9.5" cy="-67.4" r="1.8" fill="#fff2be" stroke="#9d6d1b" strokeWidth=".55" />

        {/* Traditional Khmer Sorang Kor layered crescent golden collar necklace */}
        <path d="M-6.8 -72.8Q0 -64.4 6.8 -72.8" stroke="#d99f35" strokeWidth="2.6" fill="none" />
        <path d="M-5.8 -71.6Q0 -64.6 5.8 -71.6" stroke="#fff2be" strokeWidth="1" strokeDasharray="0 1.65" fill="none" />
        <circle cy="-66.2" r="1.25" fill="#fff4c4" stroke="#8c5a16" strokeWidth=".4" />

        {/* Traditional chignon hair bun, golden Khmer crown pin & cascading jasmine garland */}
        <circle cy="-100.5" r="5.2" fill="#241a15" />
        <path d="M-3.4 -102.2Q-1 -104.8 2.4 -103.8" stroke="#8a6a58" strokeWidth=".8" fill="none" />
        <circle cx="-8.8" cy="-85.4" r="1.6" fill="#e2b189" />
        <circle cx="8.8" cy="-85.4" r="1.6" fill="#e2b189" />
        <path d="M-8.6 -88Q-8.8 -96 0 -96Q8.8 -96 8.6 -88Q8.6 -80.6 3.4 -77.6Q0 -76 -3.4 -77.6Q-8.6 -80.6 -8.6 -88Z" fill="#e2b189" />
        <path d="M-8.6 -88Q-8.8 -96 0 -96Q8.8 -96 8.6 -88Q8.6 -80.6 3.4 -77.6Q0 -76 -3.4 -77.6Q-8.6 -80.6 -8.6 -88Z" fill="url(#tx-face)" stroke="none" />
        <circle cx="-4.8" cy="-82.6" r="2" fill="#d9583f" opacity=".26" stroke="none" />
        <circle cx="4.8" cy="-82.6" r="2" fill="#d9583f" opacity=".26" stroke="none" />
        <path d="M-9.4 -84Q-11.4 -98 0 -98.4Q11.4 -98 9.4 -84Q8 -91.6 0 -93.6Q-8 -91.6 -9.4 -84Z" fill="#241a15" />
        <path d="M-5.8 -98.2Q0 -102 5.8 -98.2" stroke="#d99f35" strokeWidth="2.3" fill="none" />
        <path d="M-5.2 -98.8Q0 -102.2 5.2 -98.8" stroke="#fff0b8" strokeWidth=".85" strokeDasharray="0 1.8" fill="none" />
        <path d="M0 -102.4L1.7 -105.8L0 -104.4L-1.7 -105.8Z" fill="#f3cf6e" stroke="#8c5a16" strokeWidth=".4" />
        {[[7.2, -96.4], [9, -94], [6.6, -93.6], [9.4, -90.8], [9.7, -87.8]].map(([cx, cy], idx) => (
          <circle key={`${cx},${cy}`} cx={cx} cy={cy} r={idx < 3 ? 1.5 : 1.15} fill="#fffaf0" stroke="#7a9a4e" strokeWidth=".28" />
        ))}
        <path d="M-9.2 -83.4v2.6M9.2 -83.4v2.6" stroke="#d99f35" strokeWidth="1.6" />
        <circle cx="-9.2" cy="-80.2" r="1" fill="#fff0b8" stroke="#8c5a16" strokeWidth=".35" />
        <circle cx="9.2" cy="-80.2" r="1" fill="#fff0b8" stroke="#8c5a16" strokeWidth=".35" />
        {/* Warm eyes & serene smile */}
        <path d="M-5.4 -88.6q1.6 -1.2 3.2 -.3M2.2 -88.9q1.6 -1 3.2 .3" stroke="#241a15" strokeWidth=".78" fill="none" />
        <path d="M-5 -85.8q1.4 1.3 2.9 .1M2.1 -85.7q1.4 1.2 2.9 -.1" stroke="#241a15" strokeWidth=".9" fill="none" />
        <path d="M-2.1 -80.6Q0 -81.3 2.1 -80.6Q0 -78.7 -2.1 -80.6Z" fill="#b8443f" stroke="none" />
        <path d="M-2.4 -80.7Q0 -79.5 2.4 -80.7" stroke="#6e2a22" strokeWidth=".5" fill="none" />

        {/* Graceful Sampeah greeting hands with golden bangles */}
        <path d="M-11 -67L-12.4 -56L-1.4 -63.5M11 -67L12.4 -56L1.4 -63.5" stroke={INK} strokeWidth="5.2" fill="none" />
        <path d="M-11 -67L-12.4 -56L-1.4 -63.5M11 -67L12.4 -56L1.4 -63.5" stroke="#e2b189" strokeWidth="3.9" fill="none" />
        <path d="M-11 -67.5L-12.6 -58M11 -67.5L12.6 -58" stroke={INK} strokeWidth="7" fill="none" />
        <path
          d="M-11 -67.5L-12.6 -58M11 -67.5L12.6 -58"
          stroke={color.womanTop}
          strokeWidth="5.8"
          fill="none"
          style={{ transition: "stroke 560ms cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
        <path d="M-2.5 -62Q-2.9 -70 0 -74.6V-61ZM2.5 -62Q2.9 -70 0 -74.6V-61Z" fill="#e2b189" />
        <path d="M-4.4 -61.4l2.4 -1.8M4.4 -61.4l-2.4 -1.8" stroke="#e6b550" strokeWidth="1.7" />
      </g>
    </svg>
  );
}

interface DressNodes {
  atelier: HTMLElement;
  arch: HTMLElement | null;
  preview: HTMLElement | null;
  swatches: {
    wrap: HTMLElement;
    rod: HTMLElement | null;
    drape: HTMLElement | null;
    pearl: HTMLElement | null;
    flower: SVGElement | null;
  }[];
  bars: HTMLElement[];
}

/**
 * Khmer Royal Silk Atelier — Pinned Couture Runway Dress Code Section.
 * As the guest scrolls through the pinned stage, the 4 pastel silk drapes
 * physically unroll from their golden Khmer rods and the illustrated couple's
 * traditional garments automatically morph across all 4 dress-code colors.
 */
export function DressCodeSection({ lang }: { lang: Language }) {
  const isKm = lang === "km";
  const [activeId, setActiveId] = useState<DressCodeColor["id"]>("lavender");
  const trackRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<DressNodes | null>(null);
  const petalsRef = useRef<PetalsHandle>(null);
  const manualOverride = useRef(false);
  const scrollIndexRef = useRef(0);
  const pinned = usePinned();

  const selected =
    INVITATION_DATA.dressCode.find((c) => c.id === activeId) ??
    INVITATION_DATA.dressCode[0];

  useLayoutEffect(() => {
    const root = trackRef.current;
    const atelier = root?.querySelector<HTMLElement>(".atelier-stage") ?? null;
    if (!root || !atelier || !pinned) {
      nodesRef.current = null;
      return;
    }
    const swatches = [...atelier.querySelectorAll<HTMLElement>(".silk-scroll-card")].map((wrap) => ({
      wrap,
      rod: wrap.querySelector<HTMLElement>(".silk-rod"),
      drape: wrap.querySelector<HTMLElement>(".silk-drape"),
      pearl: wrap.querySelector<HTMLElement>(".silk-swatch-pearl"),
      flower: wrap.querySelector<SVGElement>(".silk-crown-flower"),
    }));
    const arch = atelier.querySelector<HTMLElement>(".atelier-arch");
    const preview = atelier.querySelector<HTMLElement>(".atelier-preview");
    const bars = [...atelier.querySelectorAll<HTMLElement>(".dress-dots i")];
    nodesRef.current = { atelier, arch, preview, swatches, bars };

    return () => {
      atelier.style.transform = atelier.style.opacity = "";
      atelier.style.removeProperty("--foil");
      if (arch) arch.style.transform = arch.style.opacity = "";
      if (preview) preview.style.transform = preview.style.opacity = "";
      for (const s of swatches) {
        s.wrap.style.transform = s.wrap.style.opacity = "";
        if (s.rod) s.rod.style.transform = "";
        if (s.drape) s.drape.style.transform = "";
        if (s.pearl) s.pearl.style.transform = s.pearl.style.opacity = "";
        if (s.flower) s.flower.style.transform = "";
      }
      for (const bar of bars) bar.style.transform = "";
      nodesRef.current = null;
    };
  }, [pinned]);

  // Pinned 1:1 scroll choreography: 3D atelier entrance -> 4 silk scrolls unrolling
  // downward from gold rods -> couple spotlight -> live 4-color couture transformation
  useScene(trackRef, "pin", pinned, (p) => {
    const n = nodesRef.current;
    if (!n) return;

    const enter = easeOut(part(p, 0, 0.22));
    n.atelier.style.opacity = String(mix(0.35, 1, part(p, 0, 0.12)));
    n.atelier.style.transform =
      enter < 0.999
        ? `perspective(1500px) translate3d(0, ${(1 - enter) * 34}px, 0) rotateX(${(1 - enter) * 16}deg) scale(${mix(0.91, 1, enter)})`
        : "";
    n.atelier.style.setProperty("--foil", `${mix(140, -45, part(p, 0.08, 0.96)).toFixed(1)}%`);

    if (n.arch) {
      const archT = easeOut(part(p, 0.04, 0.34));
      n.arch.style.transform = `translate3d(0, ${(1 - archT) * -22}%, 0)`;
      n.arch.style.opacity = String((archT * 0.2).toFixed(3));
    }

    for (let i = 0; i < n.swatches.length; i++) {
      const start = 0.06 + i * 0.075;
      const end = start + 0.26;
      const t = easeOut(part(p, start, end));
      const unfurl = easeInOut(part(p, start + 0.04, end + 0.04));
      const { wrap, rod, drape, pearl, flower } = n.swatches[i];
      wrap.style.opacity = String(part(p, start, start + 0.12));
      wrap.style.transform = `translate3d(0, ${(1 - t) * 28}px, 0)`;
      if (rod) rod.style.transform = `scaleX(${t.toFixed(3)})`;
      if (drape) drape.style.transform = unfurl < 0.999 ? `scaleY(${mix(0.08, 1, unfurl).toFixed(3)})` : "";
      if (flower) {
        const bloom = easeBack(part(p, start + 0.12, end + 0.08));
        flower.style.transform = `rotate(${((1 - bloom) * -170).toFixed(1)}deg) scale(${Math.max(0, bloom).toFixed(3)})`;
      }
      if (pearl) {
        const pop = easeBack(part(p, start + 0.16, end + 0.1));
        pearl.style.transform = `scale(${Math.max(0, pop).toFixed(3)})`;
        pearl.style.opacity = String(part(p, start + 0.15, end + 0.04));
      }
    }

    if (n.preview) {
      const prevT = easeOut(part(p, 0.28, 0.52));
      n.preview.style.opacity = String(prevT.toFixed(3));
      n.preview.style.transform = `translate3d(0, ${((1 - prevT) * 32).toFixed(1)}px, 0) scale(${mix(0.94, 1, prevT).toFixed(3)})`;
    }

    // Automatically morph the couple's garments through all 4 silk colors across p=0.44..0.96
    if (p < 0.05) {
      manualOverride.current = false;
    }
    const parade = part(p, 0.44, 0.96);
    for (let i = 0; i < n.bars.length; i++) {
      const seg = part(parade, i / 4, (i + 1) / 4);
      n.bars[i].style.transform = `scaleX(${seg.toFixed(3)})`;
    }
    if (!manualOverride.current) {
      const idx = Math.min(3, Math.floor(parade * 3.999));
      if (idx !== scrollIndexRef.current) {
        scrollIndexRef.current = idx;
        setActiveId(INVITATION_DATA.dressCode[idx].id);
      }
    }
  });

  const handleManualSelect = (
    id: DressCodeColor["id"],
    e?: MouseEvent<HTMLButtonElement>,
  ) => {
    manualOverride.current = true;
    setActiveId(id);
    if (e) {
      const box = e.currentTarget.getBoundingClientRect();
      petalsRef.current?.burst(
        e.clientX || box.left + box.width / 2,
        e.clientY || box.top + box.height / 2,
        6,
        14,
      );
    }
  };

  return (
    <section
      id="dress-code"
      aria-labelledby="dress-code-title"
      className="relative"
    >
      {/* Pinned Royal Midnight Navy Khmer Silk Atelier Track (header stays visible throughout) */}
      <div ref={trackRef} className="dress-track" data-pinned={pinned}>
        <div className="stage dress-stage">
          <Petals ref={petalsRef} ambient={false} />
          <div className="dress-stage-inner mx-auto w-full max-w-[900px]">
            {/* Sunlit Cotton-Paper Ceremonial Header kept cleanly in view during scroll */}
            <div className="text-center mb-3 sm:mb-5">
              <p className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#8C661C]">
                Guest Attire · Dress Code
              </p>
              <h2
                id="dress-code-title"
                className="mt-1 khmer-display text-xl sm:text-3xl text-[#212739] !py-0.5"
              >
                <Words
                  lang={lang}
                  text={isKm ? "ពណ៌សម្លៀកបំពាក់ភ្ញៀវកិត្តិយស" : "Guest Attire Palette"}
                />
              </h2>
              <p className="mt-1 mx-auto max-w-[560px] text-xs sm:text-sm text-[#212739]/78 khmer-body !leading-relaxed">
                {isKm
                  ? "សូមអញ្ជើញភ្ញៀវកិត្តិយសជ្រើសរើសសម្លៀកបំពាក់ពណ៌ស្រាលទាំង៤ខាងក្រោម ដើម្បីបង្កើនសោភ័ណភាពក្នុងពិធី"
                  : "We warmly invite our guests to celebrate in soft pastel tones from our ceremony palette."}
              </p>
            </div>

            <div className="atelier-stage w-full">
            <div className="silk" aria-hidden="true" />
            {/* Ambient color glow smoothly echoing whichever pastel silk is active */}
            <div
              aria-hidden="true"
              className="atelier-ambient"
              style={{
                background: `radial-gradient(ellipse 68% 58% at 50% 42%, ${selected.hex}2b 0%, ${selected.deepHex}18 46%, transparent 78%)`,
              }}
            />
            <div className="atelier-arch" aria-hidden="true" />

            {/* Four Unfurling Draped Cambodian Silk Scrolls (Exact 4 Swatches from color-code-2.png) */}
            <div
              role="radiogroup"
              aria-label={isKm ? "ជ្រើសរើសពណ៌សម្លៀកបំពាក់" : "Select guest attire palette color"}
              className="relative z-10 grid grid-cols-4 gap-2 sm:gap-5"
            >
              {INVITATION_DATA.dressCode.map((swatch) => {
                const active = swatch.id === selected.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={(e) => handleManualSelect(swatch.id, e)}
                    className="silk-scroll-card group cursor-pointer text-center"
                    data-active={active}
                  >
                    {/* Golden Khmer Hanger Bar + Blooming Phka Chan Crown */}
                    <span className="silk-rod" aria-hidden="true">
                      <ChanFlower
                        tint={swatch.id}
                        className="silk-crown-flower"
                      />
                    </span>

                    {/* Draped Pleated Silk Swatch with Khmer Brocade Texture & Gold Hem */}
                    <span
                      className="silk-drape"
                      style={{
                        background: `linear-gradient(90deg, ${swatch.deepHex} 0%, ${swatch.hex} 16%, ${swatch.lightHex} 32%, ${swatch.hex} 50%, ${swatch.deepHex}d8 66%, ${swatch.lightHex} 82%, ${swatch.hex} 94%, ${swatch.deepHex} 100%)`,
                      }}
                    >
                      <span className="silk-weave" aria-hidden="true" />
                      <span className="silk-sheen" aria-hidden="true" />
                      {/* Centered pure flat swatch pearl so the exact dress-code color is unmistakable */}
                      <span
                        className="silk-swatch-pearl"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      {/* Traditional woven gold Khmer hem strip at bottom of the silk drape */}
                      <span className="silk-gold-hem" aria-hidden="true" />
                    </span>

                    {/* Khmer + English Labels */}
                    <span className="mt-2.5 sm:mt-3.5 block">
                      <span className="block khmer-body text-[11px] sm:text-base font-semibold text-[#fff6e4] !leading-snug">
                        {swatch.nameKm}
                      </span>
                      <span className="hidden sm:block font-serif italic text-sm text-[#ebd2a2]/90">
                        {swatch.nameEn}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Interactive Khmer Ceremonial Couple & Styling Note */}
            <div className="atelier-preview relative z-10 mt-5 sm:mt-8">
              <div className="atelier-couple-wrap">
                <KhmerAttirePreview color={selected} />
              </div>

              <div className="atelier-copy text-center md:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#e2c278]/45 bg-[#0c162b]/70 px-3.5 py-1">
                  <span
                    className="h-3 w-3 rounded-full border border-[#fff6e4]/80 shadow-[0_0_10px_currentColor]"
                    style={{ backgroundColor: selected.hex, color: selected.hex }}
                    aria-hidden="true"
                  />
                  <span className="khmer-body text-xs sm:text-sm font-medium text-[#fff6e4]">
                    {selected.nameKm}
                  </span>
                  <span className="text-[#e2c278]/70" aria-hidden="true">·</span>
                  <span className="font-serif italic text-xs sm:text-sm text-[#ebd2a2]">
                    {selected.nameEn}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${selected.id}-${lang}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.34, ease: EASE_SILK }}
                    className="mt-3 sm:mt-4"
                  >
                    <p className="khmer-body text-sm sm:text-lg font-semibold text-foil-on-navy !leading-relaxed">
                      {isKm ? selected.poeticKm : selected.poeticEn}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-[15px] leading-relaxed text-[#fff6e4]/88 khmer-body">
                      {isKm ? selected.tipKm : selected.tipEn}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Quick tactile palette ribbon & scroll progress bars */}
                <div className="mt-4 pt-3.5 border-t border-[#e2c278]/25 flex flex-wrap items-center justify-center md:justify-between gap-3">
                  <p className="text-[11px] sm:text-xs text-[#ebd2a2]/82 khmer-body">
                    {isKm
                      ? "អូសចុះក្រោម ឬចុចលើផ្ទាំងសូត្រ ដើម្បីមើលគំរូពណ៌ទាំង ៤"
                      : "Scroll or tap any silk drape above to preview all four colors"}
                  </p>
                  <div className="inline-flex items-center gap-2.5">
                    {INVITATION_DATA.dressCode.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        aria-label={isKm ? c.nameKm : c.nameEn}
                        aria-pressed={c.id === selected.id}
                        onClick={(e) => handleManualSelect(c.id, e)}
                        className="h-4 w-4 rounded-full cursor-pointer transition-transform duration-300"
                        style={{
                          backgroundColor: c.hex,
                          transform: c.id === selected.id ? "scale(1.28)" : "scale(0.95)",
                          boxShadow:
                            c.id === selected.id
                              ? `0 0 0 2px #14203b, 0 0 0 3.5px #f0d28b, 0 0 12px ${c.hex}`
                              : "0 0 0 1px rgba(255,246,228,0.45)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Four-segment golden progress indicator along the bottom of the pinned runway */}
            {pinned && (
              <div className="dress-dots relative z-10 mt-3.5 sm:mt-4" aria-hidden="true">
                {INVITATION_DATA.dressCode.map((c) => (
                  <span key={c.id}>
                    <i style={{ backgroundColor: c.hex }} />
                  </span>
                ))}
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
