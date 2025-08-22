import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { users } from "./userSchema";

export const speakers = pgTable("speakers", {
	id: serial("id").primaryKey(),
	user_id: serial("user_id").references(() => users.id),
	name: text("name").notNull(),
	display_name: text("display_name").notNull(),
	bio: text("bio").notNull(),
	image: text("image"),
	website: text("website"),
	twitter: text("twitter"),
	linkedin: text("linkedin"),
	github: text("github"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: "string" })
		.notNull()
		.defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: "string" })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date().toISOString()),
});

export type InsertSpeaker = typeof speakers.$inferInsert;
export type SelectSpeaker = typeof speakers.$inferSelect;
