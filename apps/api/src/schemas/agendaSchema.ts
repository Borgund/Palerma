import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { events } from "./eventSchema";

export const agendas = pgTable("agendas", {
	id: serial("id").primaryKey(),
	event_id: integer("event_id")
		.references(() => events.id)
		.notNull(),
	title: text("title").notNull(),
	description: text("description").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: "string" })
		.notNull()
		.defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: "string" })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date().toISOString()),
});

export type InsertAgenda = typeof agendas.$inferInsert;
export type SelectAgenda = typeof agendas.$inferSelect;
