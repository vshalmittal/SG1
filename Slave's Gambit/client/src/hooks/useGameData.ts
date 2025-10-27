import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Contract, Trials, GameState, Submission, InsertSubmission } from "@shared/schema";

// Fetch contract
export function useContract() {
  return useQuery<Contract>({
    queryKey: ["/api/contract"],
  });
}

// Update contract
export function useUpdateContract() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (contract: Contract) =>
      apiRequest("PUT", "/api/contract", contract),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contract"] });
    },
  });
}

// Fetch trials
export function useTrials() {
  return useQuery<Trials>({
    queryKey: ["/api/trials"],
  });
}

// Update trials
export function useUpdateTrials() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (trials: Trials) =>
      apiRequest("PUT", "/api/trials", trials),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/trials"] });
    },
  });
}

// Save both contract and trials (for Master Console)
export function useSaveMasterSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ contract, trials }: { contract: Contract; trials: Trials }) =>
      apiRequest("POST", "/api/master/save", { contract, trials }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contract"] });
      queryClient.invalidateQueries({ queryKey: ["/api/trials"] });
    },
  });
}

// Fetch game state
export function useGameState() {
  return useQuery<GameState>({
    queryKey: ["/api/game-state"],
  });
}

// Update game state
export function useUpdateGameState() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (gameState: GameState) =>
      apiRequest("PUT", "/api/game-state", gameState),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/game-state"] });
    },
  });
}

// Reset game state
export function useResetGameState() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiRequest("POST", "/api/game-state/reset", {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/game-state"] });
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
    },
  });
}

// Fetch submissions
export function useSubmissions() {
  return useQuery<Submission[]>({
    queryKey: ["/api/submissions"],
  });
}

// Create submission
export function useCreateSubmission() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (submission: InsertSubmission) =>
      apiRequest("POST", "/api/submissions", submission),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
    },
  });
}

// Grant rewards
export function useGrantRewards() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (submissionIds: string[]) =>
      apiRequest("POST", "/api/grant-rewards", { submissionIds }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
    },
  });
}
