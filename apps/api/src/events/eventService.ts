import { eq } from "drizzle-orm";
import { database } from "@/config/database";
import { events } from "@/schemas";

type ICreateParams = {
	description: string;
	author_id: number;
	slug: string;
	title: string;
	location: string;
	cover_image: string;
	cover_charge: number;
	cover_charge_type: string;
	cover_charge_currency: string;
	start_at: string;
	end_at: string;
	capacity: number;
	visibility: string;
};

export class EventServices {
	async create(params: ICreateParams) {
		const result = await database.insert(events).values(params).returning({
			id: events.id,
		});
		return result.at(0);
	}

	async getAll() {
		const result = await database.select().from(events);
		return result;
	}

	async getById(id: number) {
		const result = await database
			.select()
			.from(events)
			.where(eq(events.id, id));
		return result.at(0);
	}
}
