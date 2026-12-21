import type { Metadata, Viewport } from "next";
import "@fontsource/great-vibes/latin-400.css";
import "@fontsource-variable/eb-garamond/wght.css";
import "@fontsource-variable/eb-garamond/wght-italic.css";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource/moul/khmer-400.css";
import "@fontsource-variable/kantumruy-pro/wght.css";
import "lenis/dist/lenis.css";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#111b30",
  width: "device-width",
  initialScale: 1,
};

// Shared links need the public address, or their preview image will not load.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "សិរីមង្គលពិធីភ្ជាប់ពាក្យ · LON Sokponleu & SIN Morokot",
  description:
    "សូមគោរពអញ្ជើញចូលរួមសិរីមង្គលពិធីភ្ជាប់ពាក្យ លន់ សុខពន្លឺ និង ស៊ិន មរកត · Sunday, 10 January 2027 in Siem Reap, Cambodia.",
  openGraph: {
    title: "សិរីមង្គលពិធីភ្ជាប់ពាក្យ · LON Sokponleu & SIN Morokot",
    description:
      "You are warmly invited to the Engagement Ceremony of LON Sokponleu & SIN Morokot · Sunday, 10 January 2027 · Siem Reap, Cambodia.",
    type: "website",
    locale: "km_KH",
  },
  twitter: {
    card: "summary_large_image",
    title: "Engagement Ceremony · LON Sokponleu & SIN Morokot",
    description:
      "Sunday, 10 January 2027 · Siem Reap, Cambodia · Warmly inviting you to celebrate with us.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="km">
      <body className="min-h-screen selection:bg-[#C2B6D6]/40 selection:text-[#212739]">
        {children}
      </body>
    </html>
  );
}
