"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Share2, X } from "lucide-react";
import type { Language } from "@/lib/invitation-data";

interface ShareLinkModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export function ShareLinkModal({ open, lang, onClose }: ShareLinkModalProps) {
  const isKm = lang === "km";
  const [guestInput, setGuestInput] = useState("");
  const [copied, setCopied] = useState(false);

  const generatedUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    const base = `${window.location.origin}${window.location.pathname}`;
    const trimmed = guestInput.trim();
    if (!trimmed) return base;
    return `${base}?to=${encodeURIComponent(trimmed)}`;
  }, [guestInput]);

  const handleCopy = async () => {
    if (!generatedUrl) return;
    try {
      await navigator.clipboard.writeText(generatedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleNativeShare = async () => {
    if (!generatedUrl || typeof navigator === "undefined" || !navigator.share) {
      await handleCopy();
      return;
    }
    try {
      await navigator.share({
        title: "សិរីមង្គលពិធីភ្ជាប់ពាក្យ · LON Sokponleu & SIN Morokot",
        text: guestInput.trim()
          ? `សូមគោរពអញ្ជើញ ${guestInput.trim()} ចូលរួមពិធីភ្ជាប់ពាក្យ លន់ សុខពន្លឺ & ស៊ិន មរកត (10 Jan 2027)`
          : "You are cordially invited to the Engagement Ceremony of LON Sokponleu & SIN Morokot (10 Jan 2027)",
        url: generatedUrl,
      });
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#212739]/55 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.32, ease: [0.19, 1, 0.22, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[440px] cotton-card-stock border border-[#B88E37]/48 p-7 sm:p-9 text-left shadow-[0_32px_80px_rgba(33,39,57,0.45)]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-2 border border-[#212739]/10 pointer-events-none"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#212739]/18 text-[#212739]/70 hover:text-[#212739] hover:border-[#212739] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <p
              className={`relative z-10 text-xs text-[#8C661C] ${
                isKm
                  ? "khmer-body font-medium"
                  : "font-[family-name:var(--font-cinzel)] tracking-[0.22em] uppercase"
              }`}
            >
              {isKm ? "បង្កើតតំណអញ្ជើញផ្ទាល់ខ្លួន" : "Personalized Invite Link"}
            </p>

            <h3 className="relative z-10 mt-1.5 khmer-display text-lg text-[#212739]">
              {isKm ? "ផ្ញើធៀបអញ្ជើញដល់ភ្ញៀវ" : "Address a Guest Envelope"}
            </h3>
            <p className="relative z-10 mt-1 text-xs sm:text-sm text-[#212739]/72 khmer-body">
              {isKm
                ? "បញ្ចូលឈ្មោះភ្ញៀវ ដើម្បីឱ្យឈ្មោះរបស់គាត់បង្ហាញលើស្រោមធៀបអញ្ជើញដោយស្វ័យប្រវត្តិ។"
                : "Type your guest's name so their name is printed on the royal navy envelope."}
            </p>

            <div className="relative z-10 mt-5">
              <label
                htmlFor="share-guest-name"
                className="block text-xs text-[#8C661C] mb-1 khmer-body"
              >
                {isKm ? "ឈ្មោះភ្ញៀវកិត្តិយស" : "Guest Name"}
              </label>
              <input
                id="share-guest-name"
                type="text"
                value={guestInput}
                onChange={(e) => setGuestInput(e.target.value)}
                placeholder={
                  isKm ? "ឧ. លោក វិបុល និងគ្រួសារ" : "e.g., Sophea & Family"
                }
                className="w-full border-b border-[#212739]/30 bg-transparent py-2.5 text-sm text-[#212739] placeholder:text-[#212739]/35 focus:border-[#212739] focus:outline-none khmer-body"
              />
            </div>

            <div className="relative z-10 mt-4 bg-[#FAF6E9] border border-[#212739]/12 px-3.5 py-2.5 text-xs text-[#212739]/75 break-all">
              {generatedUrl || "https://your-site.com/?to=Guest"}
            </div>

            <div className="relative z-10 mt-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className="navy-editorial-btn flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-medium cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span className="khmer-body">
                  {copied
                    ? isKm
                      ? "បានចម្លងតំណ!"
                      : "Copied!"
                    : isKm
                      ? "ចម្លងតំណ"
                      : "Copy Link"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleNativeShare}
                className="cream-outline-btn inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-3 text-xs sm:text-sm font-medium cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span className="khmer-body">{isKm ? "ចែករំលែក" : "Share"}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
