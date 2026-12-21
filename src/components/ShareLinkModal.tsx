"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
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

  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  const generatedUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    const link = new URL(window.location.pathname, window.location.origin);
    if (guestInput.trim()) link.searchParams.set("to", guestInput.trim());
    if (lang === "en") link.searchParams.set("lang", lang);
    return link.href;
  }, [guestInput, lang]);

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
      const guest = guestInput.trim();
      await navigator.share({
        title: "សិរីមង្គលពិធីភ្ជាប់ពាក្យ · LON Sokponleu & SIN Morokot",
        text: isKm
          ? `សូមគោរពអញ្ជើញ ${guest || "ភ្ញៀវកិត្តិយស"} ចូលរួមពិធីភ្ជាប់ពាក្យ លន់ សុខពន្លឺ & ស៊ិន មរកត (10 Jan 2027)`
          : `${guest ? "Dear " + guest + ", " : ""}Please join us for the engagement of LON Sokponleu and SIN Morokot on 10 January 2027 in Siem Reap.`,
        url: generatedUrl,
      });
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <dialog
      ref={dialog}
      className="m-auto w-[calc(100%-32px)] max-w-[440px] max-h-[90dvh] bg-transparent text-[#212739] backdrop:bg-[#071634]/65 backdrop:backdrop-blur-sm"
      aria-labelledby="share-heading"
      data-lenis-prevent
      onCancel={onClose}
      onClick={onClose}
    >
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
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
            className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#212739]/18 text-[#212739]/70 hover:text-[#212739] hover:border-[#212739] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <p
            className={`relative z-10 pr-8 text-xs text-[#8C661C] ${
              isKm
                ? "khmer-body font-medium"
                : "font-ceremonial tracking-[0.22em] uppercase"
            }`}
          >
            {isKm ? "បង្កើតតំណអញ្ជើញផ្ទាល់ខ្លួន" : "Personalized Invite Link"}
          </p>

          <h3 id="share-heading" className="mt-3 khmer-display text-lg text-[#212739]">
            {isKm ? "ផ្ញើធៀបអញ្ជើញដល់ភ្ញៀវ" : "Address a Guest Envelope"}
          </h3>
          <p className="relative z-10 mt-1 text-xs sm:text-sm text-[#212739]/72 khmer-body">
            {isKm
              ? "បញ្ចូលឈ្មោះភ្ញៀវ ដើម្បីឱ្យឈ្មោះរបស់គាត់បង្ហាញលើស្រោមធៀបអញ្ជើញដោយស្វ័យប្រវត្តិ។"
              : "Type your guest's name so their name is printed on the envelope."}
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
              maxLength={80}
              value={guestInput}
              onChange={(e) => {
                setGuestInput(e.target.value);
                setCopied(false);
              }}
              placeholder={
                isKm ? "ឧ. លោក វិបុល និងគ្រួសារ" : "e.g., Sophea & Family"
              }
              className="w-full border-b border-[#212739]/30 bg-transparent py-2.5 text-base text-[#212739] placeholder:text-[#212739]/35 focus:border-[#212739] focus:outline-none khmer-body"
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
      )}
    </dialog>
  );
}
