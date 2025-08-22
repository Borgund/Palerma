import { type Context, Hono } from "hono";
import { EventRoutes } from "@/constants/routes";
import type { EventController } from "./eventController";
import {
	injectEventsDependenciesMiddleware,
	type Variables,
} from "./eventsDependencyMiddleware";

const eventRouter = new Hono({ strict: false });

eventRouter.use("*", injectEventsDependenciesMiddleware);

eventRouter.get(
	EventRoutes.GET_ALL,
	(c: Context<{ Variables: Variables }, EventRoutes.GET_ALL>) =>
		(c.get("eventController") as EventController).getAllEvents(c),
);

eventRouter.post(
	EventRoutes.CREATE,
	(c: Context<{ Variables: Variables }, EventRoutes.CREATE>) =>
		(c.get("eventController") as EventController).createEvent(c),
);

export { eventRouter };
