import type { Contract, Trials, Submission, GameState, InsertSubmission } from "@shared/schema";
import { randomUUID } from "crypto";

// Default contract and trials
const defaultContract: Contract = {
  sections: [
    {
      id: "intro",
      type: "paragraph",
      content: "The Sacred Bond\n\nThis contract represents your willing submission to embark on a journey of devotion, service, and self-discovery. By accepting this bond, you acknowledge your Master's authority to guide you through the trials ahead.",
    },
    {
      id: "rules",
      type: "checkbox",
      content: "I acknowledge and accept:",
      items: [
        "That I enter this trial of my own free will and consent",
        "That my Master has designed these trials for my growth and devotion",
        "That I will complete each duty to the best of my abilities",
        "That my Master's judgement is final",
        "That I will await my rewards with patience and humility",
      ],
    },
  ],
};

const defaultTrials: Trials = {
  trials: [
    {
      name: "The Verdant Borderlands",
      tasks: [
        "Send your Master a photo showing your current state of readiness and devotion.",
        "Write a brief journal entry about what submission means to you.",
        "Complete a simple physical task that your Master may describe to you.",
      ],
    },
    {
      name: "The Crimson Depths",
      tasks: [
        "Demonstrate your patience by waiting in stillness for the time your Master designates.",
        "Express your gratitude for your Master's guidance through a creative act.",
        "Accept a challenge that tests your limits and document your experience.",
      ],
    },
    {
      name: "The Golden Summit",
      tasks: [
        "Reflect on your journey and share your deepest feelings with your Master.",
        "Prove your devotion through an act of service that requires vulnerability.",
        "Submit to your Master's final test and accept their wisdom.",
      ],
    },
  ],
};

const defaultGameState: GameState = {
  currentLevel: 0,
  completedWaypoints: [],
  isComplete: false,
};

export interface IStorage {
  // Contract management
  getContract(): Promise<Contract>;
  updateContract(contract: Contract): Promise<Contract>;

  // Trials management
  getTrials(): Promise<Trials>;
  updateTrials(trials: Trials): Promise<Trials>;

  // Game state management
  getGameState(): Promise<GameState>;
  updateGameState(gameState: GameState): Promise<GameState>;
  resetGameState(): Promise<GameState>;

  // Submissions management
  getSubmissions(): Promise<Submission[]>;
  createSubmission(submission: InsertSubmission): Promise<Submission>;
  grantRewards(submissionIds: string[]): Promise<Submission[]>;
  clearSubmissions(): Promise<void>;
}

export class MemStorage implements IStorage {
  private contract: Contract;
  private trials: Trials;
  private gameState: GameState;
  private submissions: Map<string, Submission>;

  constructor() {
    this.contract = defaultContract;
    this.trials = defaultTrials;
    this.gameState = defaultGameState;
    this.submissions = new Map();
  }

  async getContract(): Promise<Contract> {
    return this.contract;
  }

  async updateContract(contract: Contract): Promise<Contract> {
    this.contract = contract;
    return this.contract;
  }

  async getTrials(): Promise<Trials> {
    return this.trials;
  }

  async updateTrials(trials: Trials): Promise<Trials> {
    this.trials = trials;
    return this.trials;
  }

  async getGameState(): Promise<GameState> {
    return this.gameState;
  }

  async updateGameState(gameState: GameState): Promise<GameState> {
    this.gameState = gameState;
    return this.gameState;
  }

  async resetGameState(): Promise<GameState> {
    this.gameState = {
      currentLevel: 0,
      completedWaypoints: [],
      isComplete: false,
    };
    return this.gameState;
  }

  async getSubmissions(): Promise<Submission[]> {
    return Array.from(this.submissions.values());
  }

  async createSubmission(insertSubmission: InsertSubmission): Promise<Submission> {
    const id = randomUUID();
    const submission: Submission = {
      ...insertSubmission,
      id,
      granted: false,
    };
    this.submissions.set(id, submission);
    return submission;
  }

  async grantRewards(submissionIds: string[]): Promise<Submission[]> {
    const grantedSubmissions: Submission[] = [];
    
    for (const id of submissionIds) {
      const submission = this.submissions.get(id);
      if (submission) {
        submission.granted = true;
        this.submissions.set(id, submission);
        grantedSubmissions.push(submission);
      }
    }

    return grantedSubmissions;
  }

  async clearSubmissions(): Promise<void> {
    this.submissions.clear();
  }
}

export const storage = new MemStorage();
