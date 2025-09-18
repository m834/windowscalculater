import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Calculation History table
export const calculationHistory = pgTable("calculation_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  doorCount: integer("door_count").notNull(),
  height: real("height").notNull(),
  width: real("width"),
  aluminiumType: text("aluminium_type").notNull(),
  lockType: text("lock_type").notNull(),
  unit: text("unit").notNull().default("mm"),
  results: jsonb("results").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Preset Configurations table
export const presetConfigurations = pgTable("preset_configurations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  doorCount: integer("door_count").notNull(),
  height: real("height").notNull(),
  width: real("width"),
  aluminiumType: text("aluminium_type").notNull(),
  lockType: text("lock_type").notNull(),
  unit: text("unit").notNull().default("mm"),
  isDefault: text("is_default").notNull().default("false"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Schema types
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertCalculationHistorySchema = createInsertSchema(calculationHistory).omit({
  id: true,
  createdAt: true,
});

export const insertPresetConfigurationSchema = createInsertSchema(presetConfigurations).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type CalculationHistory = typeof calculationHistory.$inferSelect;
export type InsertCalculationHistory = z.infer<typeof insertCalculationHistorySchema>;
export type PresetConfiguration = typeof presetConfigurations.$inferSelect;
export type InsertPresetConfiguration = z.infer<typeof insertPresetConfigurationSchema>;
