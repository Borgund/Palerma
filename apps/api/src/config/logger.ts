import winston from "winston";
import { isInDevelopment, isInTesting } from "./environments";

export const Logger = winston.createLogger({
	level: "info",
	defaultMeta: {
		application: "Event API",
	},
	format: winston.format.combine(
		winston.format.timestamp(),
		winston.format.json(),
	),
	transports: [
		new winston.transports.File({
			level: "info",
			dirname: "logs",
			filename: "application.log",
			silent: isInTesting || isInDevelopment,
		}),
		new winston.transports.File({
			level: "error",
			dirname: "logs",
			filename: "error.log",
			silent: isInTesting || isInDevelopment,
		}),
		new winston.transports.Console({
			level: "info",
		}),
	],
});
