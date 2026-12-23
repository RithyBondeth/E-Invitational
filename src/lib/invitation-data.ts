export type Language = "km" | "en";

export interface ScheduleMilestone {
  id: string;
  timeKm: string;
  timeEn: string;
  titleKm: string;
  titleEn: string;
  subtitleKm: string;
  subtitleEn: string;
  icon: "arrival" | "procession" | "banquet";
  /** Theme silk highlight from the couple's 5-color Khmer invitation palette */
  accentHex: string;
  accentGlow: string;
  auspicious?: boolean;
}

/**
 * Exact 5-color palette sampled from resources/color-code-1.png & color-code-2.png
 * unified with imperial Cambodian Khmer gold leaf.
 */
export const SILK_PALETTE = {
  /** resources/color-code-1.png — Royal Midnight Navy */
  midnight: "#212739",
  midnightDeep: "#121624",
  midnightPlush: "#2A324B",
  /** resources/color-code-2.png — Iridescent Khmer Silk Pastels */
  lavender: "#C2B6D6", // ស្វាយស្រាល
  cream: "#FDFED2", // គ្រីម
  skyBlue: "#BDE0F4", // ខៀវស្រាល
  sageGreen: "#E2E9B8", // បៃតងស្រាល
  /** Royal Khmer Gold Leaf Accent */
  goldLight: "#F8E8B8",
  gold: "#D4AF37",
  goldDeep: "#9D7625",
} as const;

export const INVITATION_DATA = {
  ceremonyTitle: {
    km: "សិរីមង្គលពិធីភ្ជាប់ពាក្យ",
    en: "Engagement Ceremony",
  },
  ceremonySubtitle: {
    km: "សូមគោរពអញ្ជើញ",
    en: "Cordially Invite You",
  },
  couple: {
    groom: {
      fullKm: "លន់ សុខពន្លឺ",
      fullEn: "LON Sokponleu",
      givenKm: "សុខពន្លឺ",
      givenEn: "Sokponleu",
      /** The name on the first screen, above the envelope. */
      coverEn: "Ponleu",
      familyKm: "លន់",
      familyEn: "LON",
      roleKm: "កូនប្រុសនាម",
      roleEn: "The Groom",
    },
    bride: {
      fullKm: "ស៊ិន មរកត",
      fullEn: "SIN Morokot",
      givenKm: "មរកត",
      givenEn: "Morokot",
      familyKm: "ស៊ិន",
      familyEn: "SIN",
      roleKm: "កូនស្រីនាម",
      roleEn: "The Bride",
    },
    monogramEn: "S & M",
    monogramKm: "ព • ម",
  },
  parents: {
    groomSide: {
      headingKm: "មាតាបិតាខាងប្រុស",
      headingEn: "Parents of the Groom",
      fatherKm: "លោក ឈិន ប៉េងស៊ី",
      fatherEn: "Mr. CHHIN Pengsy",
      motherKm: "លោកស្រី ម៉ន់ ចាន់ថន",
      motherEn: "Mrs. MORN Chanthon",
    },
    brideSide: {
      headingKm: "មាតាបិតាខាងស្រី",
      headingEn: "Parents of the Bride",
      fatherKm: "លោក ស៊ិន សារី",
      fatherEn: "Mr. SIN Sary",
      motherKm: "លោកស្រី ប៊ុន ចំរើន",
      motherEn: "Mrs. BUN Chamroeun",
    },
  },
  eventDate: {
    isoStart: "2027-01-10T07:30:00+07:00",
    isoEnd: "2027-01-10T14:00:00+07:00",
    dayOfWeekKm: "ថ្ងៃអាទិត្យ",
    dayOfWeekEn: "Sunday",
    dayNumber: "10",
    dayNumberKm: "១០",
    monthKm: "ខែមករា",
    monthEn: "January",
    year: "2027",
    yearKm: "២០២៧",
    fullKm: "ថ្ងៃអាទិត្យ ទី១០ ខែមករា ឆ្នាំ២០២៧",
    fullEn: "Sunday, 10 January 2027",
    shortEn: "10 · 01 · 2027",
    shortKm: "១០ · ០១ · ២០២៧",
  },
  schedule: [
    {
      id: "arrival",
      timeKm: "ម៉ោង ៧:៣០ ព្រឹក",
      timeEn: "7:30 AM",
      titleKm: "ភ្ញៀវកិត្តិយសអញ្ជើញមកដល់",
      titleEn: "Arrival of Honored Guests",
      subtitleKm:
        "ទទួលស្វាគមន៍ភ្ញៀវកិត្តិយស និងជួបជុំសំណេះសំណាលដោយក្តីសោមនស្សរីករាយ",
      subtitleEn:
        "Warm royal welcome of elders, family, and cherished friends beneath the morning ceremony pavilion",
      icon: "arrival",
      accentHex: SILK_PALETTE.skyBlue,
      accentGlow: "rgba(189, 224, 244, 0.28)",
    },
    {
      id: "procession",
      timeKm: "ម៉ោង ៨:០២ ព្រឹក",
      timeEn: "8:02 AM",
      titleKm: "ពិធីហែជំនូន និងនិយាយជើងការ",
      titleEn: "Hae Chomnoun & Engagement Blessing",
      subtitleKm:
        "ពិធីហែជំនូនតាមប្រពៃណីជាតិខ្មែរ និយាយជើងការ និងបំពាក់ចិញ្ចៀនភ្ជាប់ពាក្យ",
      subtitleEn:
        "Sacred Khmer procession of ceremonial gifts, formal betrothal blessings, and ring exchange at the auspicious hour",
      icon: "procession",
      accentHex: SILK_PALETTE.cream,
      accentGlow: "rgba(253, 254, 210, 0.3)",
      auspicious: true,
    },
    {
      id: "banquet",
      timeKm: "ម៉ោង ១១:០០ ព្រឹក",
      timeEn: "11:00 AM",
      titleKm: "អញ្ជើញភ្ញៀវកិត្តិយសពិសាភោជនីយាហារ",
      titleEn: "Grand Engagement Banquet",
      subtitleKm:
        "អញ្ជើញភ្ញៀវកិត្តិយសទាំងអស់ពិសាភោជនីយាហារថ្ងៃត្រង់ប្រកបដោយភាពស្និទ្ធស្នាល",
      subtitleEn:
        "A joyful celebratory Cambodian feast shared together with loved ones in Siem Reap",
      icon: "banquet",
      accentHex: SILK_PALETTE.sageGreen,
      accentGlow: "rgba(226, 233, 184, 0.28)",
    },
  ] satisfies ScheduleMilestone[],
  venue: {
    titleKm: "គេហដ្ឋានខាងស្រី · ខេត្តសៀមរាប",
    titleEn: "Bride's Residence · Siem Reap",
    regionKm: "ក្រុងសៀមរាប ខេត្តសៀមរាប ព្រះរាជាណាចក្រកម្ពុជា",
    regionEn: "Siem Reap, Kingdom of Cambodia",
    directionsKm: [
      "ធ្វើដំណើរតាមផ្លូវឆាលដឺហ្គោល (រុក្ខវិថីព្រះសីហនុ) ហួសផ្លូវ ៦០ ម៉ែត្រ និងមន្ទីរពេទ្យគន្ធបុប្ផា ប្រហែល ៨០០ ម៉ែត្រ",
      "បត់ស្តាំចូលតាមផ្លូវ SOS ត្រង់ឆ្ពោះទៅស្ទឹងសៀមរាប ប្រហែល ៦០០ ម៉ែត្រ",
      "មុនដល់ស្ពានស្ទឹងសៀមរាប បត់ឆ្វេងចូលប្រហែល ២០០ ម៉ែត្រ នឹងដល់គេហដ្ឋានខាងស្រី",
    ],
    directionsEn: [
      "Head north on Charles de Gaulle Ave (Preah Sihanouk Ave), about 800m past Street 60 & Kantha Bopha Hospital",
      "Turn right onto SOS Road (past SOS School) and continue east for about 600m toward Siem Reap River",
      "Just before the river bridge, turn left (north) for about 200m to reach the Bride's Residence",
    ],
  },
} as const;

const KHMER_DIGITS = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];

export function toKhmerDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => KHMER_DIGITS[Number(digit)] ?? digit);
}
