import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { organizations } from "./organizationSchema";
import { users } from "./userSchema";

export const events = pgTable("events", {
	id: serial("id").primaryKey(),
	org_id: integer("org_id").references(() => organizations.id),
	author_id: integer("author_id::integer")
		.references(() => users.id)
		.notNull(),
	slug: text("slug").unique().notNull(),
	title: text("title").notNull(),
	description: text("description").notNull().notNull(),
	location: text("location").notNull(),
	cover_image: text(),
	cover_charge: integer("cover_charge").default(0),
	cover_charge_type: text("cover_charge_type").default("fixed"),
	cover_charge_currency: text("cover_charge_currency").default("NOK"),
	start_at: timestamp("start_at", {
		withTimezone: true,
		mode: "string",
	}).notNull(),
	end_at: timestamp("end_at", { withTimezone: true, mode: "string" }).notNull(),
	capacity: integer("capacity").default(0),
	visibility: text("visibility").default("private"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: "string" })
		.notNull()
		.defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: "string" })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date().toISOString()),
});

export type InsertEvent = typeof events.$inferInsert;
export type SelectEvent = typeof events.$inferSelect;
