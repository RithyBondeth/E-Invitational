/**
 * Schematic real-world street & landmark layout for the Bride's Residence in Siem Reap
 * (13.384631° N, 103.869017° E), drawn North-up in a clean 680 x 760 viewBox
 * for easy guest navigation without animations or external map links.
 */
export const MAP_VIEW = { width: 680, height: 760 } as const;

/** Siem Reap River flowing NNE -> SSW east of the venue & crossing SOS Rd and Street 60. */
export const SIEM_REAP_RIVER =
  "M 552 12 C 538 96, 520 176, 500 250 C 488 292, 484 316, 480 338 C 468 402, 456 468, 444 535 C 430 612, 416 680, 404 748";

/** Primary boulevards: National Road 6 (bottom) & Preah Sihanouk / Charles de Gaulle Ave (left-center N-S). */
export const PRIMARY_ROADS = {
  nationalRoad6: "M 20 692 H 660",
  charlesDeGaulle: "M 188 78 V 692",
  street60: "M 188 535 H 660",
  hospitalAccess: "M 64 535 H 188",
} as const;

/** Secondary & neighborhood streets connecting to the Bride's Residence. */
export const LOCAL_ROADS = {
  /** SOS Road B.299 branching east from Charles de Gaulle Ave across Siem Reap River. */
  sosRoad: "M 188 325 H 558",
  /** 20 Ousaphear St / West River Road running parallel to Siem Reap River. */
  westRiverRoad:
    "M 386 692 C 398 632, 410 582, 422 535 C 434 470, 446 398, 458 325 C 470 262, 486 196, 504 132",
  /** East bank river road from Street 60 up to SOS Bridge. */
  eastRiverRoad:
    "M 466 535 C 478 470, 490 400, 502 325",
  /** Residential street turning north just west of SOS Bridge directly to the Bride's Residence. */
  venueStreetNS: "M 416 325 V 150",
  /** East-west residential cross-lane passing right in front of the Bride's Residence. */
  venueLaneEW: "M 332 204 H 484",
  /** Apsara Road heading north from Apsara Roundabout toward Angkor Ticket Office. */
  apsaraRoad: "M 596 452 V 535",
} as const;

/** Highlighted recommended driving route from Charles de Gaulle Ave -> SOS Road -> Bride's Residence. */
export const RECOMMENDED_ROUTE =
  "M 188 674 V 325 H 416 V 214";

/** Alternate riverfront shortcut from Street 60 Bridge -> 20 Ousaphear St -> SOS Road -> Venue. */
export const ALT_RIVER_ROUTE =
  "M 422 535 C 434 470, 446 398, 458 325 H 416";

export const MAP_PLACES = {
  venue: { x: 416, y: 198 },
  angkorNorth: { x: 188, y: 50 },
  watThmei: { x: 94, y: 256 },
  sosSchool: { x: 274, y: 370 },
  kanthaBopha: { x: 96, y: 506 },
  apsaraRoundabout: { x: 596, y: 535 },
  nationalMuseum: { x: 96, y: 632 },
  sosBridge: { x: 481, y: 325 },
  street60Bridge: { x: 444, y: 535 },
  compass: { x: 616, y: 68 },
} as const;
