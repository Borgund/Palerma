import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/schemas";

dotenv.config({ path: ".env" });

export const postgresClient = neon(Bun.env.DATABASE_URL);
export const database = drizzle({ client: postgresClient, schema });
