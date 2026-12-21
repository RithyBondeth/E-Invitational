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
    lat: 13.384631,
    lng: 103.869017,
    coordinatesLabel: "13.384631° N, 103.869017° E",
    googleMapsUrl:
      "https://www.google.com/maps/search/13.384631,+103.869017?entry=tts&g_ep=EgoyMDI1MTAyMC4wIPu8ASoASAFQAw%3D%3D&skid=06eac014-c4d4-4721-b254-9c801b60983d",
    embedUrl:
      "https://maps.google.com/maps?q=13.384631,103.869017&z=16&output=embed",
  },
} as const;

const KHMER_DIGITS = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];

export function toKhmerDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => KHMER_DIGITS[Number(digit)] ?? digit);
}

export function buildGoogleCalendarUrl(): string {
  const title = encodeURIComponent(
    "ពិធីភ្ជាប់ពាក្យ លន់ សុខពន្លឺ & ស៊ិន មរកត | Engagement of LON Sokponleu & SIN Morokot"
  );
  const details = encodeURIComponent(
    "សិរីមង្គលពិធីភ្ជាប់ពាក្យ\n" +
      "7:30 AM - Arrival of Honored Guests (ភ្ញៀវកិត្តិយសអញ្ជើញមកដល់)\n" +
      "8:02 AM - Hae Chomnoun & Engagement Blessing (ពិធីហែជំនូន និងនិយាយជើងការ)\n" +
      "11:00 AM - Grand Engagement Banquet (អញ្ជើញភ្ញៀវកិត្តិយសពិសាភោជនីយាហារ)\n\n" +
      `Map: ${INVITATION_DATA.venue.googleMapsUrl}`
  );
  const location = encodeURIComponent("13.384631, 103.869017 (Siem Reap, Cambodia)");
  const dates = "20270110T003000Z/20270110T070000Z";
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}

export function buildIcsContent(): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sokponleu & Morokot//Engagement Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:engagement-sokponleu-morokot-20270110@khmer-invite",
    "DTSTAMP:20261221T000000Z",
    "DTSTART:20270110T003000Z",
    "DTEND:20270110T070000Z",
    "SUMMARY:Engagement Ceremony — LON Sokponleu & SIN Morokot",
    "DESCRIPTION:7:30 AM Arrival of Honored Guests\\n8:02 AM Traditional Procession (Hae Chomnoun) & Engagement Blessing\\n11:00 AM Grand Engagement Banquet\\nGoogle Maps: https://www.google.com/maps/search/13.384631,+103.869017",
    "LOCATION:Siem Reap, Cambodia (13.384631, 103.869017)",
    "GEO:13.384631;103.869017",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
