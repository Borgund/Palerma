import { Hono } from "hono";
import { ApplicationRoutes } from "@/constants/routes";
import { eventRouter } from "@/events/eventRouter";
import { handlers } from "@/middlewares";

const app = new Hono({ strict: false });

app.get(ApplicationRoutes.HEALTH, (c) => {
	return c.json({
		success: true,
		message: "API is running",
	});
});
app.route(ApplicationRoutes.EVENTS, eventRouter);

app.onError(handlers.onErrorHandler);
app.notFound(handlers.onNotFoundHandler);

export default { fetch: app.fetch, port: Bun.env.PORT };
