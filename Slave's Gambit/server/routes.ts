import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  contractSchema,
  trialsSchema,
  gameStateSchema,
  insertSubmissionSchema,
  grantRewardsSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contract endpoints
  app.get("/api/contract", async (_req, res) => {
    try {
      const contract = await storage.getContract();
      res.json(contract);
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve contract" });
    }
  });

  app.put("/api/contract", async (req, res) => {
    try {
      const contract = contractSchema.parse(req.body);
      const updated = await storage.updateContract(contract);
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Invalid contract data" });
    }
  });

  // Trials endpoints
  app.get("/api/trials", async (_req, res) => {
    try {
      const trials = await storage.getTrials();
      res.json(trials);
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve trials" });
    }
  });

  app.put("/api/trials", async (req, res) => {
    try {
      const trials = trialsSchema.parse(req.body);
      const updated = await storage.updateTrials(trials);
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Invalid trials data" });
    }
  });

  // Game state endpoints
  app.get("/api/game-state", async (_req, res) => {
    try {
      const gameState = await storage.getGameState();
      res.json(gameState);
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve game state" });
    }
  });

  app.put("/api/game-state", async (req, res) => {
    try {
      const gameState = gameStateSchema.parse(req.body);
      const updated = await storage.updateGameState(gameState);
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Invalid game state data" });
    }
  });

  app.post("/api/game-state/reset", async (_req, res) => {
    try {
      const gameState = await storage.resetGameState();
      await storage.clearSubmissions();
      res.json(gameState);
    } catch (error) {
      res.status(500).json({ error: "Failed to reset game state" });
    }
  });

  // Submissions endpoints
  app.get("/api/submissions", async (_req, res) => {
    try {
      const submissions = await storage.getSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve submissions" });
    }
  });

  app.post("/api/submissions", async (req, res) => {
    try {
      const submissionData = insertSubmissionSchema.parse(req.body);
      const submission = await storage.createSubmission(submissionData);
      res.status(201).json(submission);
    } catch (error) {
      res.status(400).json({ error: "Invalid submission data" });
    }
  });

  app.post("/api/grant-rewards", async (req, res) => {
    try {
      const { submissionIds } = grantRewardsSchema.parse(req.body);
      const grantedSubmissions = await storage.grantRewards(submissionIds);
      res.json(grantedSubmissions);
    } catch (error) {
      res.status(400).json({ error: "Invalid grant rewards data" });
    }
  });

  // Master Console - Save both contract and trials in one request
  app.post("/api/master/save", async (req, res) => {
    try {
      const { contract, trials } = req.body;
      const validatedContract = contractSchema.parse(contract);
      const validatedTrials = trialsSchema.parse(trials);
      
      const updatedContract = await storage.updateContract(validatedContract);
      const updatedTrials = await storage.updateTrials(validatedTrials);
      
      res.json({
        contract: updatedContract,
        trials: updatedTrials,
      });
    } catch (error) {
      res.status(400).json({ error: "Invalid data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
