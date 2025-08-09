import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const games = pgTable("games", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  genre: text("genre").notNull(),
  coverUrl: text("cover_url"),
  romPath: text("rom_path"),
  userId: varchar("user_id").references(() => users.id),
  addedAt: timestamp("added_at").defaultNow(),
});

export const saveStates = pgTable("save_states", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  gameId: varchar("game_id").references(() => games.id),
  userId: varchar("user_id").references(() => users.id),
  stateName: text("state_name").notNull(),
  stateData: text("state_data"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const gameSettings = pgTable("game_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  graphicsFilter: text("graphics_filter").default("none"),
  frameSkip: text("frame_skip").default("auto"),
  emulationSpeed: integer("emulation_speed").default(100),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertGameSchema = createInsertSchema(games).pick({
  title: true,
  genre: true,
  coverUrl: true,
  romPath: true,
});

export const insertSaveStateSchema = createInsertSchema(saveStates).pick({
  gameId: true,
  stateName: true,
  stateData: true,
});

export const insertGameSettingsSchema = createInsertSchema(gameSettings).pick({
  graphicsFilter: true,
  frameSkip: true,
  emulationSpeed: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Game = typeof games.$inferSelect;
export type InsertGame = z.infer<typeof insertGameSchema>;
export type SaveState = typeof saveStates.$inferSelect;
export type InsertSaveState = z.infer<typeof insertSaveStateSchema>;
export type GameSettings = typeof gameSettings.$inferSelect;
export type InsertGameSettings = z.infer<typeof insertGameSettingsSchema>;
