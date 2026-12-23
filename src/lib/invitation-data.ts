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

export interface DressCodeColor {
  id: "lavender" | "cream" | "sky" | "sage";
  nameKm: string;
  nameEn: string;
  hex: string;
  /** Deeper tone of the same silk for realistic folds, brocade depth, and skirt pairing */
  deepHex: string;
  /** Luminous highlight edge for pleated satin sheen */
  lightHex: string;
  /** Harmonized Khmer garment colors for the interactive couple showcase */
  womanTop: string;
  womanSkirt: string;
  womanSash: string;
  manTop: string;
  manBottom: string;
  poeticKm: string;
  poeticEn: string;
  tipKm: string;
  tipEn: string;
}

export interface BlessingPillar {
  id: "ayu" | "vanna" | "sukha" | "bala";
  tint: "lavender" | "cream" | "sky" | "sage";
  numeralKm: string;
  numeralEn: string;
  titleKm: string;
  paliEn: string;
  titleEn: string;
  epithetKm: string;
  epithetEn: string;
  verseKm: string;
  verseEn: string;
  hex: string;
  deepHex: string;
  inkHex: string;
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
  /** Exact 4 pastel guest dress-code tones sampled from resources/color-code-2.png */
  dressCode: [
    {
      id: "lavender",
      nameKm: "ស្វាយស្រាល",
      nameEn: "Soft Lavender",
      hex: SILK_PALETTE.lavender, // #C2B6D6
      deepHex: "#7A64A3",
      lightHex: "#EAE4F5",
      womanTop: "#E7DFF4",
      womanSkirt: "#8D75B8",
      womanSash: "#C2B6D6",
      manTop: "#D5CBE8",
      manBottom: "#4A3C6B",
      poeticKm: "ភាពទន់ភ្លន់ ថ្លៃថ្នូរ និងសុភាពរាបសា",
      poeticEn: "Graceful poise & serene royal elegance",
      tipKm: "អាវប៉ាក់ ឬសម្លៀកបំពាក់ផ្លូវការពណ៌ស្វាយស្រាល គួបផ្សំជាមួយសំពត់ហូល ផាមួង ឬគ្រឿងមាសស្រាល",
      tipEn: "Soft lavender Khmer lace or formal silk paired with gold-woven hol or subtle champagne accents",
    },
    {
      id: "cream",
      nameKm: "គ្រីម",
      nameEn: "Warm Cream",
      hex: SILK_PALETTE.cream, // #FDFED2
      deepHex: "#B89A46",
      lightHex: "#FFFFEB",
      womanTop: "#FFFCE2",
      womanSkirt: "#D4B562",
      womanSash: "#FDFED2",
      manTop: "#FDFAD4",
      manBottom: "#293452",
      poeticKm: "ភាពបរិសុទ្ធ កក់ក្តៅ និងភ្លឺថ្លា",
      poeticEn: "Luminous warmth & timeless Cambodian grace",
      tipKm: "សម្លៀកបំពាក់ប្រពៃណី ឬឈុតផ្លូវការពណ៌គ្រីមស្រាល លម្អដោយក្បាច់មាស ឬពណ៌ទឹកប៊ិចចាស់",
      tipEn: "Champagne-cream traditional attire or ivory silk tailored with antique gold or navy accents",
    },
    {
      id: "sky",
      nameKm: "ខៀវស្រាល",
      nameEn: "Sky Mist Blue",
      hex: SILK_PALETTE.skyBlue, // #BDE0F4
      deepHex: "#4D86AE",
      lightHex: "#E8F5FC",
      womanTop: "#DEF0FA",
      womanSkirt: "#5B95BC",
      womanSash: "#BDE0F4",
      manTop: "#CBE7F7",
      manBottom: "#243754",
      poeticKm: "ភាពសុខសាន្ត ស្រស់ថ្លា និងសុខដុមរមនា",
      poeticEn: "Morning sky tranquility & refined charm",
      tipKm: "ឈុតប្រពៃណី ឬរ៉ូបផ្លូវការពណ៌ខៀវស្រាល ស័ក្តិសមបំផុតសម្រាប់ពិធីមង្គលពេលព្រឹក",
      tipEn: "Airy pastel sky-blue silk or formal morning wear paired with classic gold embroidery",
    },
    {
      id: "sage",
      nameKm: "បៃតងស្រាល",
      nameEn: "Soft Sage Green",
      hex: SILK_PALETTE.sageGreen, // #E2E9B8
      deepHex: "#778F4D",
      lightHex: "#F4F7DF",
      womanTop: "#EEF2D3",
      womanSkirt: "#89A15C",
      womanSash: "#E2E9B8",
      manTop: "#E4EBC1",
      manBottom: "#3D4E2B",
      poeticKm: "ភាពរីកចម្រើន ស្រស់បំព្រង និងសិរីមង្គល",
      poeticEn: "Fresh lotus harmony & auspicious prosperity",
      tipKm: "សម្លៀកបំពាក់សូត្រពណ៌បៃតងស្រាល ផ្តល់ភាពស្រស់ស្រាយ និងស៊ីគ្នាជាមួយផ្កាភ្ញីក្នុងពិធី",
      tipEn: "Soft celadon-sage Khmer silk or pastel attire echoing Siem Reap's morning lotus gardens",
    },
  ] satisfies DressCodeColor[],
  /** The Four Sacred Khmer Buddhist Blessings (ពុទ្ធពរទាំងបួនប្រការ) bestowed upon guests */
  guestBlessings: [
    {
      id: "ayu",
      tint: "lavender",
      numeralKm: "១",
      numeralEn: "I",
      titleKm: "អាយុ",
      paliEn: "Ayu",
      titleEn: "Longevity",
      epithetKm: "អាយុយឺនយូរ",
      epithetEn: "Long & Radiant Life",
      verseKm:
        "សូមមានអាយុយឺនយូរ សុខភាពមាំមួន និងពេលវេលាដ៏កក់ក្តៅជារៀងរហូតជាមួយមនុស្សជាទីស្រឡាញ់។",
      verseEn:
        "May your years be long, vibrant, and filled with lasting warmth alongside everyone you hold dear.",
      hex: SILK_PALETTE.lavender,
      deepHex: "#7A64A3",
      inkHex: "#553E82",
    },
    {
      id: "vanna",
      tint: "cream",
      numeralKm: "២",
      numeralEn: "II",
      titleKm: "វណ្ណៈ",
      paliEn: "Vanna",
      titleEn: "Grace & Honor",
      epithetKm: "កិត្តិយស និងសម្រស់ស្រស់ថ្លា",
      epithetEn: "Grace, Dignity & Radiance",
      verseKm:
        "សូមមានរស្មីស្រស់ថ្លា កិត្តិយសឧត្តុង្គឧត្តម មានអ្នកគោរពស្រឡាញ់ និងស្នាមញញឹមជានិច្ចនិរន្តរ៍។",
      verseEn:
        "May luminous grace, quiet honor, warm affection, and a serene smile accompany you wherever you go.",
      hex: SILK_PALETTE.cream,
      deepHex: "#B89337",
      inkHex: "#876214",
    },
    {
      id: "sukha",
      tint: "sky",
      numeralKm: "៣",
      numeralEn: "III",
      titleKm: "សុខៈ",
      paliEn: "Sukha",
      titleEn: "Happiness & Peace",
      epithetKm: "សុភមង្គល និងសុខសាន្ត",
      epithetEn: "Peace & Joyful Harmony",
      verseKm:
        "សូមជួបប្រទះតែសេចក្តីសុខក្សេមក្សាន្ត សុភមង្គលក្នុងក្រុមគ្រួសារ និងសំណាងល្អគ្រប់ទីកន្លែង។",
      verseEn:
        "May deep serenity, family harmony, and gentle good fortune brighten every chapter ahead of you.",
      hex: SILK_PALETTE.skyBlue,
      deepHex: "#4A84AC",
      inkHex: "#2C5E85",
    },
    {
      id: "bala",
      tint: "sage",
      numeralKm: "៤",
      numeralEn: "IV",
      titleKm: "ពលៈ",
      paliEn: "Bala",
      titleEn: "Strength & Prosperity",
      epithetKm: "កម្លាំងមាំមួន និងជោគជ័យ",
      epithetEn: "Steadfast Strength & Success",
      verseKm:
        "សូមមានកម្លាំងកាយចិត្តមាំមួន ប្រាជ្ញាវាងវៃ និងជោគជ័យគ្រប់ភារកិច្ច ព្រមទាំងសម្បូរសប្បាយជារៀងរហូត។",
      verseEn:
        "May steadfast strength of body and spirit, clear wisdom, and abundant prosperity bless all your endeavors.",
      hex: SILK_PALETTE.sageGreen,
      deepHex: "#718A46",
      inkHex: "#496126",
    },
  ] satisfies BlessingPillar[],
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
