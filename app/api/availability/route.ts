import { env } from "cloudflare:workers";

export const dynamic = "force-dynamic";

type Slot = { value: string; label: string };
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function openingHours(date: string) {
  const day = new Date(`${date}T12:00:00Z`).getUTCDay();
  if (day === 0) return null;
  return { open: 9 * 60, close: day === 6 ? 17 * 60 : 19 * 60 };
}

function zurichNow() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Zurich",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "0";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, minute: Number(get("hour")) * 60 + Number(get("minute")) };
}

function label(minute: number) {
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}

export async function GET(request: Request) {
  const db = env.DB;
  if (!db) return Response.json({ error: "Die Terminverwaltung ist momentan nicht verfügbar." }, { status: 503 });
  const url = new URL(request.url);
  const date = url.searchParams.get("date") ?? "";
  const duration = Number(url.searchParams.get("duration"));
  if (!DATE.test(date) || !Number.isInteger(duration) || duration < 15 || duration > 480) {
    return Response.json({ error: "Ungültiges Datum oder ungültige Dauer." }, { status: 400 });
  }
  const hours = openingHours(date);
  if (!hours) return Response.json({ slots: [], closed: true });

  const result = await db.prepare("SELECT slot_minute FROM booking_slots WHERE booking_date = ?").bind(date).all<{ slot_minute: number }>();
  const busy = new Set((result.results ?? []).map((row) => row.slot_minute));
  const now = zurichNow();
  const slots: Slot[] = [];
  for (let start = hours.open; start + duration <= hours.close; start += 30) {
    if (date < now.date || (date === now.date && start < now.minute + 30)) continue;
    let free = true;
    for (let minute = start; minute < start + duration; minute += 15) {
      if (busy.has(minute)) { free = false; break; }
    }
    if (free) slots.push({ value: label(start), label: label(start) });
  }
  return Response.json({ slots, closed: false });
}
