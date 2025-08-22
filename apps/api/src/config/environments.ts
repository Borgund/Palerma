export const Environments = {
	PORT: {
		type: "number",
		defaultValue: 3000,
	},

	DATABASE_URL: {
		type: "string",
	},
};

export const DATABASE_MIGRATIONS_PATH = "./migrations";
export const isInTesting = Bun.env.NODE_ENV === "test";
export const isInDevelopment = Bun.env.NODE_ENV === "development";
