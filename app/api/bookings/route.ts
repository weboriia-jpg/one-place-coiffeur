import { env } from "cloudflare:workers";
import { z } from "zod";

export const dynamic = "force-dynamic";

const serviceData = {
  haircut: { price: 25, duration: 30 },
  beard: { price: 15, duration: 30 },
  eyebrows: { price: 10, duration: 15 },
  child: { price: 20, duration: 30 },
} as const;

const payloadSchema = z.object({
  people: z.array(z.object({
    id: z.number().int(),
    services: z.array(z.enum(["haircut", "beard", "eyebrows", "child"])).min(1).max(4),
  })).min(1).max(8),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  name: z.string().trim().min(2).max(80).regex(/^[A-Za-zÀ-ÖØ-öø-ÿ' .-]+$/, "Ungültiger Name"),
  phone: z.string().trim().min(7).max(30).refine((value) => {
    const digits = value.replace(/\D/g, "");
    return /^[+0-9()\s./-]+$/.test(value) && digits.length >= 9 && digits.length <= 15;
  }, "Ungültige Telefonnummer"),
  note: z.string().trim().max(500).default(""),
});

function hoursFor(date: string) {
  const day = new Date(`${date}T12:00:00Z`).getUTCDay();
  if (day === 0) return null;
  return { open: 540, close: day === 6 ? 1020 : 1140 };
}

function confirmationCode() {
  return `ORP-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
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

export async function POST(request: Request) {
  try {
    const db = env.DB;
    if (!db) return Response.json({ error: "Die Terminverwaltung ist momentan nicht verfügbar." }, { status: 503 });
    const parsed = payloadSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Bitte alle Angaben prüfen." }, { status: 400 });
    const payload = parsed.data;
    const uniquePeople = payload.people.map((person) => ({ ...person, services: [...new Set(person.services)] }));
    let totalPrice = 0;
    let duration = 0;
    uniquePeople.forEach((person) => person.services.forEach((service) => {
      totalPrice += serviceData[service].price;
      duration += serviceData[service].duration;
    }));
    duration = Math.ceil(duration / 15) * 15;
    const [hour, minute] = payload.time.split(":").map(Number);
    const start = hour * 60 + minute;
    const end = start + duration;
    const hours = hoursFor(payload.date);
    const now = zurichNow();
    const isPast = payload.date < now.date || (payload.date === now.date && start < now.minute + 30);
    if (!hours || isPast || start < hours.open || end > hours.close || start % 30 !== 0) {
      return Response.json({ error: "Dieses Zeitfenster liegt ausserhalb der Öffnungszeiten." }, { status: 400 });
    }

    const id = crypto.randomUUID();
    const code = confirmationCode();
    const statements = [
      db.prepare(`INSERT INTO bookings (id, confirmation_code, booking_date, start_minute, end_minute, customer_name, phone, note, people_json, total_price, duration_minutes, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed')`)
        .bind(id, code, payload.date, start, end, payload.name, payload.phone, payload.note, JSON.stringify(uniquePeople), totalPrice, duration),
    ];
    for (let slot = start; slot < end; slot += 15) {
      statements.push(db.prepare("INSERT INTO booking_slots (booking_id, booking_date, slot_minute) VALUES (?, ?, ?)").bind(id, payload.date, slot));
    }
    await db.batch(statements);
    return Response.json({ confirmationCode: code, totalPrice, duration }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("UNIQUE") || message.includes("booking_slot_unique")) {
      return Response.json({ error: "Dieses Zeitfenster wurde gerade gebucht. Bitte eine andere Zeit wählen." }, { status: 409 });
    }
    return Response.json({ error: "Die Buchung konnte nicht gespeichert werden. Bitte nochmals versuchen." }, { status: 500 });
  }
}
