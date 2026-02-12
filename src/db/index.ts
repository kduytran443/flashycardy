import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

// IMPORTANT:
// Set DATABASE_URL in your .env file (see instructions in README / setup docs)
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const sql = neon(connectionString);

export const db = drizzle(sql);

export * from "./schema";

