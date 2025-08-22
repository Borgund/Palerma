import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { agendas } from "./agendaSchema";
import { organizations } from "./organizationSchema";
import { speakers } from "./speakerSchema";

export const agendaItems = pgTable("agenda_items", {
	id: serial("id").primaryKey(),
	agenda_id: integer("agenda_id")
		.references(() => agendas.id)
		.notNull(),
	title: text("title").notNull(),
	description: text("description").notNull(),
	start_at: timestamp("start_at", {
		withTimezone: true,
		mode: "string",
	}).notNull(),
	end_at: timestamp("end_at", { withTimezone: true, mode: "string" }).notNull(),
	speaker_id: integer("speaker_id::integer").references(() => speakers.id),
	organization_id: integer("organization_id").references(
		() => organizations.id,
	),
	createdAt: timestamp("created_at", {
		withTimezone: true,
		mode: "string",
	}).defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: "string" })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date().toISOString()),
});

export type InsertAgendaItem = typeof agendaItems.$inferInsert;
export type SelectAgendaItem = typeof agendaItems.$inferSelect;
