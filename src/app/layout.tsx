import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Kantumruy_Pro,
  Moul,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const moul = Moul({
  weight: "400",
  subsets: ["khmer", "latin"],
  variable: "--font-moul",
  display: "swap",
});

const kantumruy = Kantumruy_Pro({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["khmer", "latin"],
  variable: "--font-kantumruy",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF6E9",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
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
    <html
      lang="km"
      className={`${moul.variable} ${kantumruy.variable} ${cormorant.variable} ${cinzel.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-[#FAF6E9] text-[#212739] selection:bg-[#C2B6D6]/40 selection:text-[#212739]">
        {children}
      </body>
    </html>
  );
}
