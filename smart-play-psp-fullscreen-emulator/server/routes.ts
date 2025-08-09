import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGameSchema, insertSaveStateSchema, insertGameSettingsSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const DEFAULT_USER_ID = "default-user";

  // Game routes
  app.get("/api/games", async (req, res) => {
    try {
      const games = await storage.getGamesByUser(DEFAULT_USER_ID);
      res.json(games);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch games" });
    }
  });

  app.post("/api/games", async (req, res) => {
    try {
      const gameData = insertGameSchema.parse(req.body);
      const game = await storage.createGame({
        ...gameData,
        userId: DEFAULT_USER_ID
      });
      res.json(game);
    } catch (error) {
      res.status(400).json({ message: "Invalid game data" });
    }
  });

  app.delete("/api/games/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteGame(id);
      if (deleted) {
        res.json({ success: true });
      } else {
        res.status(404).json({ message: "Game not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to delete game" });
    }
  });

  // Save state routes
  app.get("/api/save-states/:gameId", async (req, res) => {
    try {
      const { gameId } = req.params;
      const saveStates = await storage.getSaveStates(gameId, DEFAULT_USER_ID);
      res.json(saveStates);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch save states" });
    }
  });

  app.post("/api/save-states", async (req, res) => {
    try {
      const saveStateData = insertSaveStateSchema.parse(req.body);
      const saveState = await storage.createSaveState({
        ...saveStateData,
        userId: DEFAULT_USER_ID
      });
      res.json(saveState);
    } catch (error) {
      res.status(400).json({ message: "Invalid save state data" });
    }
  });

  app.delete("/api/save-states/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteSaveState(id);
      if (deleted) {
        res.json({ success: true });
      } else {
        res.status(404).json({ message: "Save state not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to delete save state" });
    }
  });

  // Settings routes
  app.get("/api/settings", async (req, res) => {
    try {
      const settings = await storage.getGameSettings(DEFAULT_USER_ID);
      res.json(settings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  app.put("/api/settings", async (req, res) => {
    try {
      const settingsData = insertGameSettingsSchema.parse(req.body);
      const settings = await storage.updateGameSettings(DEFAULT_USER_ID, settingsData);
      res.json(settings);
    } catch (error) {
      res.status(400).json({ message: "Invalid settings data" });
    }
  });

  // ROM upload endpoint (mock implementation)
  app.post("/api/upload-rom", async (req, res) => {
    try {
      // In a real implementation, this would handle file uploads
      // For now, we'll just simulate ROM processing
      const { fileName, fileSize } = req.body;
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create a mock game entry
      const game = await storage.createGame({
        title: fileName.replace(/\.[^/.]+$/, ""), // Remove file extension
        genre: "Unknown",
        coverUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
        romPath: `/roms/${fileName}`,
        userId: DEFAULT_USER_ID
      });
      
      res.json({ 
        success: true, 
        message: "ROM uploaded successfully",
        game 
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to upload ROM" });
    }
  });

  // Statistics endpoint
  app.get("/api/statistics", async (req, res) => {
    try {
      const games = await storage.getGamesByUser(DEFAULT_USER_ID);
      const saveStates = [];
      
      for (const game of games) {
        const states = await storage.getSaveStates(game.id, DEFAULT_USER_ID);
        saveStates.push(...states);
      }
      
      res.json({
        gamesPlayed: games.length,
        hoursPlayed: Math.floor(Math.random() * 1000) + 500, // Mock data
        saveStates: saveStates.length,
        achievements: Math.floor(Math.random() * 100) + 50 // Mock data
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch statistics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
