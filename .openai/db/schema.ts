import { sql } from "drizzle-orm";
import { integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const bookings = sqliteTable("bookings", {
  id: text("id").primaryKey(),
  confirmationCode: text("confirmation_code").notNull().unique(),
  bookingDate: text("booking_date").notNull(),
  startMinute: integer("start_minute").notNull(),
  endMinute: integer("end_minute").notNull(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  note: text("note").notNull().default(""),
  peopleJson: text("people_json").notNull(),
  totalPrice: integer("total_price").notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  status: text("status").notNull().default("confirmed"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const bookingSlots = sqliteTable("booking_slots", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  bookingId: text("booking_id").notNull().references(() => bookings.id, { onDelete: "cascade" }),
  bookingDate: text("booking_date").notNull(),
  slotMinute: integer("slot_minute").notNull(),
}, (table) => [uniqueIndex("booking_slot_unique").on(table.bookingDate, table.slotMinute)]);
