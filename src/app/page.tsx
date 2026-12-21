import type { Metadata } from "next";
import { InvitationShell } from "@/components/InvitationShell";
import type { Language } from "@/lib/invitation-data";

interface PageProps {
  searchParams: Promise<{
    to?: string | string[];
    lang?: string | string[];
  }>;
}

function getSingleParam(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const guestName = getSingleParam(params.to)?.trim();

  if (guestName) {
    return {
      title: `សូមគោរពអញ្ជើញ ${guestName} · ពិធីភ្ជាប់ពាក្យ LON Sokponleu & SIN Morokot`,
      description: `Cordially inviting ${guestName} to the Engagement Ceremony of LON Sokponleu & SIN Morokot · Sunday, 10 January 2027 · Siem Reap, Cambodia.`,
      openGraph: {
        title: `សូមគោរពអញ្ជើញ ${guestName} · LON Sokponleu & SIN Morokot`,
        description:
          "សិរីមង្គលពិធីភ្ជាប់ពាក្យ · Sunday, 10 January 2027 · Siem Reap, Cambodia.",
        type: "website",
      },
    };
  }

  return {
    title: "សិរីមង្គលពិធីភ្ជាប់ពាក្យ · LON Sokponleu & SIN Morokot",
    description:
      "You are warmly invited to the Engagement Ceremony of LON Sokponleu & SIN Morokot · Sunday, 10 January 2027 · Siem Reap, Cambodia.",
  };
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const guestName = getSingleParam(params.to)?.trim();
  const langParam = getSingleParam(params.lang);
  const initialLang: Language = langParam === "en" ? "en" : "km";

  return <InvitationShell guestName={guestName} initialLang={initialLang} />;
}
