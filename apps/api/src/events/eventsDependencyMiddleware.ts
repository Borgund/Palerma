import { createMiddleware } from "hono/factory";
import { EventController } from "./eventController";
import { EventServices } from "./eventService";

export type Variables = {
	eventController: EventController;
};

const eventServices = new EventServices();
const eventController = new EventController(eventServices);

export const injectEventsDependenciesMiddleware = createMiddleware<{
	Variables: Variables;
}>(async (c, next) => {
	c.set("eventController", eventController);
	await next();
});
