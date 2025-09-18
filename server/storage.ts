import { 
  type User, 
  type InsertUser,
  type CalculationHistory,
  type InsertCalculationHistory,
  type PresetConfiguration,
  type InsertPresetConfiguration,
  users,
  calculationHistory,
  presetConfigurations
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Calculation History operations
  getCalculationHistory(): Promise<CalculationHistory[]>;
  getCalculationHistoryById(id: string): Promise<CalculationHistory | undefined>;
  createCalculationHistory(history: InsertCalculationHistory): Promise<CalculationHistory>;
  deleteCalculationHistory(id: string): Promise<void>;
  
  // Preset Configuration operations
  getPresetConfigurations(): Promise<PresetConfiguration[]>;
  getPresetConfigurationById(id: string): Promise<PresetConfiguration | undefined>;
  createPresetConfiguration(preset: InsertPresetConfiguration): Promise<PresetConfiguration>;
  updatePresetConfiguration(id: string, preset: Partial<PresetConfiguration>): Promise<PresetConfiguration>;
  deletePresetConfiguration(id: string): Promise<void>;
}


export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Calculation History operations
  async getCalculationHistory(): Promise<CalculationHistory[]> {
    return await db
      .select()
      .from(calculationHistory)
      .orderBy(desc(calculationHistory.createdAt));
  }

  async getCalculationHistoryById(id: string): Promise<CalculationHistory | undefined> {
    const [history] = await db
      .select()
      .from(calculationHistory)
      .where(eq(calculationHistory.id, id));
    return history || undefined;
  }

  async createCalculationHistory(history: InsertCalculationHistory): Promise<CalculationHistory> {
    const [created] = await db
      .insert(calculationHistory)
      .values(history)
      .returning();
    return created;
  }

  async deleteCalculationHistory(id: string): Promise<void> {
    await db.delete(calculationHistory).where(eq(calculationHistory.id, id));
  }

  // Preset Configuration operations
  async getPresetConfigurations(): Promise<PresetConfiguration[]> {
    return await db
      .select()
      .from(presetConfigurations)
      .orderBy(desc(presetConfigurations.createdAt));
  }

  async getPresetConfigurationById(id: string): Promise<PresetConfiguration | undefined> {
    const [preset] = await db
      .select()
      .from(presetConfigurations)
      .where(eq(presetConfigurations.id, id));
    return preset || undefined;
  }

  async createPresetConfiguration(preset: InsertPresetConfiguration): Promise<PresetConfiguration> {
    const [created] = await db
      .insert(presetConfigurations)
      .values(preset)
      .returning();
    return created;
  }

  async updatePresetConfiguration(id: string, preset: Partial<PresetConfiguration>): Promise<PresetConfiguration> {
    const [updated] = await db
      .update(presetConfigurations)
      .set(preset)
      .where(eq(presetConfigurations.id, id))
      .returning();
    return updated;
  }

  async deletePresetConfiguration(id: string): Promise<void> {
    await db.delete(presetConfigurations).where(eq(presetConfigurations.id, id));
  }
}

export const storage = new DatabaseStorage();
