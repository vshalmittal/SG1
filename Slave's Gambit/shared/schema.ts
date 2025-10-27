import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Contract section types
export const contractSectionSchema = z.object({
  id: z.string(),
  type: z.enum(['paragraph', 'checkbox']),
  content: z.string(),
  items: z.array(z.string()).optional(), // For checkbox lists
});

export type ContractSection = z.infer<typeof contractSectionSchema>;

export const contractSchema = z.object({
  sections: z.array(contractSectionSchema),
});

export type Contract = z.infer<typeof contractSchema>;

// Trial (Level) schema
export const trialSchema = z.object({
  name: z.string(),
  tasks: z.array(z.string()),
});

export type Trial = z.infer<typeof trialSchema>;

export const trialsSchema = z.object({
  trials: z.array(trialSchema).length(3),
});

export type Trials = z.infer<typeof trialsSchema>;

// Submission schema
export const submissionSchema = z.object({
  id: z.string(),
  levelIndex: z.number().min(0).max(2),
  taskIndex: z.number(),
  task: z.string(),
  rating: z.number().min(1).max(10),
  petition: z.string(),
  granted: z.boolean().default(false),
});

export type Submission = z.infer<typeof submissionSchema>;

export const insertSubmissionSchema = submissionSchema.omit({ id: true, granted: true });
export type InsertSubmission = z.infer<typeof insertSubmissionSchema>;

// Game state schema
export const gameStateSchema = z.object({
  currentLevel: z.number().min(0).max(2),
  completedWaypoints: z.array(z.object({
    levelIndex: z.number(),
    taskIndex: z.number(),
  })),
  isComplete: z.boolean(),
});

export type GameState = z.infer<typeof gameStateSchema>;

// Grant rewards schema
export const grantRewardsSchema = z.object({
  submissionIds: z.array(z.string()),
});

export type GrantRewards = z.infer<typeof grantRewardsSchema>;
