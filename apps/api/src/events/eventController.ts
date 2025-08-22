import type { Context } from "hono";
import { StatusCodes } from "http-status-codes";
import type { EventRoutes } from "@/constants/routes";
import type { ErrorResponse, SuccessResponse } from "@/types/responses";
import type { EventServices } from "./eventService";
import type { Variables } from "./eventsDependencyMiddleware";

export class EventController {
	constructor(private eventService: EventServices) {}

	async getAllEvents(
		c: Context<{ Variables: Variables }, EventRoutes.GET_ALL>,
	) {
		const events = await this.eventService.getAll();
		return c.json({ events });
	}

	async createEvent(c: Context<{ Variables: Variables }, EventRoutes.CREATE>) {
		const {
			description,
			author_id,
			slug,
			title,
			location,
			cover_image,
			cover_charge,
			cover_charge_type,
			cover_charge_currency,
			start_at,
			end_at,
			capacity,
			visibility,
		} = await c.req.json();

		const result = await this.eventService.create({
			description,
			author_id,
			slug,
			title,
			location,
			cover_image,
			cover_charge,
			cover_charge_type,
			cover_charge_currency,
			start_at,
			end_at,
			capacity,
			visibility,
		});
		if (!result) {
			return c.json<ErrorResponse>(
				{
					success: false,
					error: "Failed to create event",
					code: "SERVER_ERROR",
				},
				StatusCodes.INTERNAL_SERVER_ERROR,
			);
		}
		const { id } = result;

		return c.json<SuccessResponse<{ id: number }>>(
			{
				success: true,
				data: { id },
			},
			StatusCodes.CREATED,
		);
	}
}
