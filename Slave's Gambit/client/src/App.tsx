import { useState, useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";

// Hooks
import {
  useContract,
  useTrials,
  useGameState,
  useUpdateGameState,
  useResetGameState,
  useSubmissions,
  useCreateSubmission,
  useSaveMasterSettings,
  useGrantRewards,
} from "./hooks/useGameData";

// Pages
import MainMenu from "./pages/main-menu";
import ContractView from "./pages/contract-view";
import MasterConsole from "./pages/master-console";
import GameMap from "./pages/game-map";
import TaskModal from "./pages/task-modal";
import ReviewSubmissions from "./pages/review-submissions";
import Winnings from "./pages/winnings";
import AwaitingJudgement from "./pages/awaiting-judgement";
import AudioPlayer from "./components/audio-player";

import type { Contract, Trials, InsertSubmission } from "@shared/schema";

type View =
  | "main-menu"
  | "contract"
  | "master-console"
  | "game-map"
  | "review-submissions"
  | "winnings"
  | "awaiting-judgement";

function GameContent() {
  const { toast } = useToast();

  // Fetch data
  const { data: contract } = useContract();
  const { data: trials } = useTrials();
  const { data: gameState } = useGameState();
  const { data: submissions = [] } = useSubmissions();

  // Mutations
  const saveMasterSettings = useSaveMasterSettings();
  const updateGameState = useUpdateGameState();
  const resetGameState = useResetGameState();
  const createSubmission = useCreateSubmission();
  const grantRewards = useGrantRewards();

  // Local state
  const [currentView, setCurrentView] = useState<View>("main-menu");
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState<{
    levelIndex: number;
    taskIndex: number;
    task: string;
  } | null>(null);

  // Loading state
  if (!contract || !trials || !gameState) {
    return (
      <div className="min-h-screen w-full bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Granted rewards (from submissions)
  const grantedRewards = submissions.filter((s) => s.granted);

  // Handlers
  const handleBeginTrial = () => {
    resetGameState.mutate(undefined, {
      onSuccess: () => {
        setCurrentView("game-map");
      },
    });
  };

  const handleAcceptContract = () => {
    toast({
      title: "Bond Accepted",
      description: "You may now begin your trial.",
    });
    setCurrentView("main-menu");
  };

  const handleSaveConsole = (newContract: Contract, newTrials: Trials) => {
    saveMasterSettings.mutate(
      { contract: newContract, trials: newTrials },
      {
        onSuccess: () => {
          toast({
            title: "Changes Saved",
            description: "Contract and trials have been updated.",
          });
          setCurrentView("main-menu");
        },
      }
    );
  };

  const handleWaypointClick = (levelIndex: number, taskIndex: number, task: string) => {
    setCurrentTask({ levelIndex, taskIndex, task });
    setTaskModalOpen(true);
  };

  const handleTaskSubmit = (rating: number, petition: string) => {
    if (!currentTask) return;

    const submissionData: InsertSubmission = {
      levelIndex: currentTask.levelIndex,
      taskIndex: currentTask.taskIndex,
      task: currentTask.task,
      rating,
      petition,
    };

    createSubmission.mutate(submissionData, {
      onSuccess: () => {
        // Update game state to mark waypoint as completed
        const newGameState = {
          ...gameState,
          completedWaypoints: [
            ...gameState.completedWaypoints,
            {
              levelIndex: currentTask.levelIndex,
              taskIndex: currentTask.taskIndex,
            },
          ],
        };

        updateGameState.mutate(newGameState, {
          onSuccess: () => {
            setTaskModalOpen(false);
            setCurrentTask(null);

            toast({
              title: "Submission Recorded",
              description: "Your performance and petition have been noted.",
            });
          },
        });
      },
    });
  };

  const handleProceedToNextLevel = () => {
    const newGameState = {
      ...gameState,
      currentLevel: Math.min(gameState.currentLevel + 1, 2),
    };

    updateGameState.mutate(newGameState, {
      onSuccess: () => {
        toast({
          title: "Trial Advanced",
          description: `Proceeding to ${trials.trials[newGameState.currentLevel]?.name}`,
        });
      },
    });
  };

  const handleCompleteJourney = () => {
    const newGameState = {
      ...gameState,
      isComplete: true,
    };

    updateGameState.mutate(newGameState, {
      onSuccess: () => {
        setCurrentView("awaiting-judgement");
      },
    });
  };

  const handleGrantRewards = (submissionIds: string[]) => {
    grantRewards.mutate(submissionIds, {
      onSuccess: () => {
        setCurrentView("winnings");
      },
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <AudioPlayer enabled={audioEnabled} />
      
      {currentView === "main-menu" && (
        <MainMenu
          onBeginTrial={handleBeginTrial}
          onViewContract={() => setCurrentView("contract")}
          onReviewSubmissions={() => setCurrentView("review-submissions")}
          onMasterConsole={() => setCurrentView("master-console")}
          audioEnabled={audioEnabled}
          onToggleAudio={() => setAudioEnabled(!audioEnabled)}
        />
      )}

      {currentView === "contract" && (
        <ContractView
          contract={contract}
          onBack={() => setCurrentView("main-menu")}
          onAccept={handleAcceptContract}
        />
      )}

      {currentView === "master-console" && (
        <MasterConsole
          contract={contract}
          trials={trials}
          onSave={handleSaveConsole}
          onBack={() => setCurrentView("main-menu")}
        />
      )}

      {currentView === "game-map" && (
        <>
          <GameMap
            trials={trials}
            gameState={gameState}
            submissions={submissions}
            onWaypointClick={handleWaypointClick}
            onProceedToNextLevel={handleProceedToNextLevel}
            onComplete={handleCompleteJourney}
            onBack={() => setCurrentView("main-menu")}
          />
          <TaskModal
            open={taskModalOpen}
            task={currentTask?.task || ""}
            onSubmit={handleTaskSubmit}
            onClose={() => {
              setTaskModalOpen(false);
              setCurrentTask(null);
            }}
          />
        </>
      )}

      {currentView === "review-submissions" && (
        <ReviewSubmissions
          submissions={submissions}
          trialNames={trials.trials.map((t) => t.name)}
          onGrantRewards={handleGrantRewards}
          onBack={() => setCurrentView("main-menu")}
        />
      )}

      {currentView === "winnings" && (
        <Winnings
          grantedRewards={grantedRewards}
          onBack={() => setCurrentView("main-menu")}
        />
      )}

      {currentView === "awaiting-judgement" && (
        <AwaitingJudgement onBack={() => setCurrentView("main-menu")} />
      )}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <GameContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
