import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

// A collection of flashcards belonging to a specific user
export const decks = pgTable("decks", {
  id: uuid("id").defaultRandom().primaryKey(),
  // Clerk user ID (or similar auth provider user id)
  userId: text("user_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Individual flashcards associated with a deck
export const cards = pgTable("cards", {
  id: uuid("id").defaultRandom().primaryKey(),
  deckId: uuid("deck_id")
    .notNull()
    .references(() => decks.id, { onDelete: "cascade" }),
  front: text("front").notNull(),
  back: text("back").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

