import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertCalculationHistorySchema, 
  insertPresetConfigurationSchema,
  type CalculationHistory,
  type PresetConfiguration
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Calculation History routes
  app.get("/api/calculation-history", async (req, res) => {
    try {
      const history = await storage.getCalculationHistory();
      res.json(history);
    } catch (error) {
      console.error("Error fetching calculation history:", error);
      res.status(500).json({ error: "Failed to fetch calculation history" });
    }
  });

  app.post("/api/calculation-history", async (req, res) => {
    try {
      const result = insertCalculationHistorySchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid calculation history data", details: result.error.issues });
      }
      
      const history = await storage.createCalculationHistory(result.data);
      res.status(201).json(history);
    } catch (error) {
      console.error("Error creating calculation history:", error);
      res.status(500).json({ error: "Failed to create calculation history" });
    }
  });

  app.get("/api/calculation-history/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const history = await storage.getCalculationHistoryById(id);
      if (!history) {
        return res.status(404).json({ error: "Calculation history not found" });
      }
      res.json(history);
    } catch (error) {
      console.error("Error fetching calculation history by ID:", error);
      res.status(500).json({ error: "Failed to fetch calculation history" });
    }
  });

  app.delete("/api/calculation-history/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteCalculationHistory(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting calculation history:", error);
      res.status(500).json({ error: "Failed to delete calculation history" });
    }
  });

  // Preset Configuration routes
  app.get("/api/preset-configurations", async (req, res) => {
    try {
      const presets = await storage.getPresetConfigurations();
      res.json(presets);
    } catch (error) {
      console.error("Error fetching preset configurations:", error);
      res.status(500).json({ error: "Failed to fetch preset configurations" });
    }
  });

  app.post("/api/preset-configurations", async (req, res) => {
    try {
      const result = insertPresetConfigurationSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid preset configuration data", details: result.error.issues });
      }
      
      const preset = await storage.createPresetConfiguration(result.data);
      res.status(201).json(preset);
    } catch (error) {
      console.error("Error creating preset configuration:", error);
      res.status(500).json({ error: "Failed to create preset configuration" });
    }
  });

  app.get("/api/preset-configurations/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const preset = await storage.getPresetConfigurationById(id);
      if (!preset) {
        return res.status(404).json({ error: "Preset configuration not found" });
      }
      res.json(preset);
    } catch (error) {
      console.error("Error fetching preset configuration by ID:", error);
      res.status(500).json({ error: "Failed to fetch preset configuration" });
    }
  });

  app.put("/api/preset-configurations/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const preset = await storage.updatePresetConfiguration(id, req.body);
      res.json(preset);
    } catch (error) {
      console.error("Error updating preset configuration:", error);
      res.status(500).json({ error: "Failed to update preset configuration" });
    }
  });

  app.delete("/api/preset-configurations/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deletePresetConfiguration(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting preset configuration:", error);
      res.status(500).json({ error: "Failed to delete preset configuration" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
