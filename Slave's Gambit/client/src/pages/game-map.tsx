import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import type { Trials, GameState, Submission } from "@shared/schema";

interface GameMapProps {
  trials: Trials;
  gameState: GameState;
  submissions: Submission[];
  onWaypointClick: (levelIndex: number, taskIndex: number, task: string) => void;
  onProceedToNextLevel: () => void;
  onComplete: () => void;
  onBack: () => void;
}

export default function GameMap({
  trials,
  gameState,
  submissions,
  onWaypointClick,
  onProceedToNextLevel,
  onComplete,
  onBack,
}: GameMapProps) {
  const currentTrial = trials.trials[gameState.currentLevel];
  const totalWaypoints = currentTrial.tasks.length;
  const completedInCurrentLevel = gameState.completedWaypoints.filter(
    (w) => w.levelIndex === gameState.currentLevel
  ).length;

  const isWaypointCompleted = (levelIndex: number, taskIndex: number) => {
    return gameState.completedWaypoints.some(
      (w) => w.levelIndex === levelIndex && w.taskIndex === taskIndex
    );
  };

  const getActiveWaypoint = () => {
    const completed = gameState.completedWaypoints.filter(
      (w) => w.levelIndex === gameState.currentLevel
    );
    return completed.length;
  };

  const activeWaypointIndex = getActiveWaypoint();
  const canProceed = completedInCurrentLevel === totalWaypoints && gameState.currentLevel < 2;
  const isComplete = gameState.currentLevel === 2 && completedInCurrentLevel === totalWaypoints;

  useEffect(() => {
    if (isComplete && !gameState.isComplete) {
      onComplete();
    }
  }, [isComplete, gameState.isComplete, onComplete]);

  // Calculate waypoint positions along a curving path
  const getWaypointPosition = (index: number, total: number) => {
    const containerWidth = 100; // percentage
    const xStep = containerWidth / (total + 1);
    const x = xStep * (index + 1);
    
    // Create a subtle S-curve
    const midpoint = total / 2;
    const deviation = Math.sin((index / total) * Math.PI * 2) * 8;
    const y = 50 + deviation;

    return { x, y };
  };

  return (
    <div className="min-h-screen w-full bg-background overflow-hidden">
      {/* Header */}
      <div className="bg-card/50 backdrop-blur-sm border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button variant="ghost" onClick={onBack} data-testid="button-back">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="text-center flex-1">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground" data-testid="text-trial-name">
              {currentTrial.name}
            </h2>
            <p className="text-sm text-muted-foreground mt-1" data-testid="text-progress">
              Submission Progress: {completedInCurrentLevel} / {totalWaypoints}
            </p>
          </div>
          <div className="w-24" />
        </div>
      </div>

      {/* Map Container */}
      <div className="relative h-[calc(100vh-120px)] w-full overflow-hidden">
        {/* Background - Dark crimson parchment texture */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card/30">
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 text-9xl opacity-20">🗡</div>
            <div className="absolute bottom-20 right-20 text-9xl opacity-20">⚜️</div>
            <div className="absolute top-1/2 left-1/4 text-7xl opacity-15">🌹</div>
          </div>
        </div>

        {/* SVG Path and Waypoints */}
        <div className="relative h-full w-full flex items-center justify-center px-12">
          <svg className="absolute inset-0 w-full h-full" style={{ overflow: "visible" }}>
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Draw the crimson path */}
            {currentTrial.tasks.map((_, index) => {
              if (index === 0) return null;
              const from = getWaypointPosition(index - 1, totalWaypoints);
              const to = getWaypointPosition(index, totalWaypoints);
              const isSegmentCompleted = isWaypointCompleted(gameState.currentLevel, index - 1);

              return (
                <line
                  key={`path-${index}`}
                  x1={`${from.x}%`}
                  y1={`${from.y}%`}
                  x2={`${to.x}%`}
                  y2={`${to.y}%`}
                  stroke={isSegmentCompleted ? "hsl(348 83% 47%)" : "hsl(0 0% 30%)"}
                  strokeWidth="4"
                  filter={isSegmentCompleted ? "url(#glow)" : "none"}
                  className={isSegmentCompleted ? "animate-draw-path" : ""}
                  style={{
                    strokeDasharray: isSegmentCompleted ? "1000" : "none",
                    strokeDashoffset: isSegmentCompleted ? "1000" : "0",
                  }}
                />
              );
            })}
          </svg>

          {/* Waypoints */}
          <div className="relative w-full h-full">
            {currentTrial.tasks.map((task, index) => {
              const pos = getWaypointPosition(index, totalWaypoints);
              const isCompleted = isWaypointCompleted(gameState.currentLevel, index);
              const isActive = index === activeWaypointIndex && !isCompleted;
              const isInactive = index > activeWaypointIndex && !isCompleted;

              return (
                <div
                  key={index}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                >
                  <button
                    onClick={() => isActive && onWaypointClick(gameState.currentLevel, index, task)}
                    disabled={!isActive}
                    className={`
                      relative w-12 h-12 flex items-center justify-center rounded-full
                      transition-all duration-300 border-2
                      ${isActive ? "cursor-pointer animate-pulse-glow scale-110" : ""}
                      ${isCompleted ? "bg-accent border-accent scale-105" : ""}
                      ${isInactive ? "bg-muted/30 border-muted opacity-60" : ""}
                      ${isActive ? "bg-primary border-primary" : ""}
                    `}
                    data-testid={`waypoint-${index}`}
                  >
                    {isCompleted && <Compass className="w-6 h-6 text-accent-foreground animate-shimmer" />}
                    {!isCompleted && (
                      <svg width="24" height="24" viewBox="0 0 24 24">
                        <line
                          x1="6"
                          y1="6"
                          x2="18"
                          y2="18"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <line
                          x1="18"
                          y1="6"
                          x2="6"
                          y2="18"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </button>
                  
                  {/* Waypoint label */}
                  <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                    <span className="text-xs font-semibold text-foreground/70">
                      Stop {index + 1}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Proceed Button */}
        {canProceed && (
          <div className="absolute bottom-8 right-8 animate-fade-in">
            <Button
              size="lg"
              onClick={onProceedToNextLevel}
              className="text-lg font-semibold shadow-2xl"
              data-testid="button-proceed"
            >
              Proceed to Next Trial
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
