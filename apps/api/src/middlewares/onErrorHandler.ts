import type { ErrorHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import { StatusCodes } from "http-status-codes";
import { Logger } from "@/config";

export const onErrorHandler: ErrorHandler = (error, c) => {
	Logger.error(error.message);

	if (error instanceof HTTPException) {
		return c.json({}, error.status);
	}

	return c.json(
		{
			error: [error.message],
		},
		StatusCodes.INTERNAL_SERVER_ERROR,
	);
};
