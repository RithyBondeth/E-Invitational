import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

interface RsvpRecord {
  id: string;
  name: string;
  attending: "yes" | "no";
  guests: number;
  message: string;
  createdAt: string;
}

const SEED_ENTRIES: RsvpRecord[] = [
  {
    id: "seed-1",
    name: "មិត្តភក្តិជិតស្និទ្ធ · Close Friends",
    attending: "yes",
    guests: 2,
    message:
      "សូមជូនពរ សុខពន្លឺ និង មរកត ជួបតែសេចក្តីសុខ សុភមង្គល និងស្រឡាញ់គ្នាជារៀងរហូត! Wishing you both endless joy and a lifetime of love.",
    createdAt: "2026-12-21T07:00:00.000Z",
  },
];

const DATA_FILE = path.join(process.cwd(), "data", "rsvps.json");

// In-memory fallback for read-only serverless runtimes (e.g., Vercel Functions without external DB)
let memoryStore: RsvpRecord[] | null = null;

async function readEntries(): Promise<RsvpRecord[]> {
  if (memoryStore) return memoryStore;
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as RsvpRecord[];
    memoryStore = Array.isArray(parsed) && parsed.length > 0 ? parsed : [...SEED_ENTRIES];
    return memoryStore;
  } catch {
    memoryStore = [...SEED_ENTRIES];
    return memoryStore;
  }
}

async function writeEntries(entries: RsvpRecord[]): Promise<void> {
  memoryStore = entries;
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(entries, null, 2), "utf8");
  } catch {
    // Gracefully keep in-memory store if filesystem is read-only
  }
}

export async function GET() {
  const entries = await readEntries();
  return NextResponse.json({ entries });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<RsvpRecord>;
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";
    const attending = body.attending === "no" ? "no" : "yes";
    const guests =
      attending === "yes"
        ? Math.min(Math.max(Number(body.guests) || 1, 1), 10)
        : 0;
    const message =
      typeof body.message === "string" ? body.message.trim().slice(0, 320) : "";

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const entry: RsvpRecord = {
      id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      attending,
      guests,
      message,
      createdAt: new Date().toISOString(),
    };

    const current = await readEntries();
    const updated = [entry, ...current].slice(0, 150);
    await writeEntries(updated);

    return NextResponse.json({ entry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
