import { INVITATION_DATA, toKhmerDigits, type Language } from "@/lib/invitation-data";
import { MapIllustration } from "./MapIllustration";

/**
 * Static, easy-to-read cartoon direction map section without any animations
 * or external Google Maps links.
 */
export function VenueSection({ lang }: { lang: Language }) {
  const isKm = lang === "km";
  const { venue } = INVITATION_DATA;
  const steps = isKm ? venue.directionsKm : venue.directionsEn;

  return (
    <section
      id="venue"
      className="px-4 sm:px-6 py-20 sm:py-28 border-t border-[#212739]/10"
      aria-labelledby="venue-title"
    >
      <div className="mx-auto max-w-[720px]">
        <div className="text-center">
          <p className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#8C661C]">
            Siem Reap · Kingdom of Cambodia
          </p>
          <h2 id="venue-title" className="mt-2 khmer-display text-2xl sm:text-3xl text-[#212739]">
            {isKm ? "ទីតាំងប្រារព្ធពិធី" : "Ceremony Venue"}
          </h2>
          <p className="mt-1 text-base sm:text-lg font-semibold text-[#212739] khmer-body">
            {isKm ? venue.titleKm : venue.titleEn}
          </p>
          <p className="mt-0.5 text-xs sm:text-sm text-[#212739]/75 khmer-body">
            {isKm ? venue.regionKm : venue.regionEn}
          </p>
        </div>

        <div className="mt-8 sm:mt-10 cotton-card-stock border border-[#B88E37]/55 p-3 sm:p-5 shadow-[0_24px_54px_-26px_rgba(33,39,57,0.34)]">
          <div className="bg-[#FFF9EA] border border-[#C79A3F]/60 overflow-hidden">
            <MapIllustration lang={lang} />
          </div>

          <ol className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 text-left">
            {steps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 bg-[#FFFDF6]/90 border border-[#C79A3F]/35 px-3.5 py-2.5"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#212739] text-[11px] font-semibold text-[#FDFED2]">
                  {isKm ? toKhmerDigits(idx + 1) : idx + 1}
                </span>
                <span className="text-xs sm:text-[13px] leading-relaxed text-[#212739]/90 khmer-body">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
