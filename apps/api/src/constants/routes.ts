export enum ApplicationRoutes {
	EVENTS = "api/events",
	HEALTH = "api/health",
}

export enum EventRoutes {
	CREATE = "/",
	GET_ALL = "/",
	GET_BY_ID = "/:id",
	UPDATE = "/:id",
	DELETE = "/:id",
}
