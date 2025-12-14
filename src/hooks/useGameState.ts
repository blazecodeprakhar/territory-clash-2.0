import { useState, useEffect, useCallback } from "react";
import { useGameSettings } from "./useGameSettings";

interface Position {
  x: number;
  y: number;
}

interface GameState {
  player: {
    x: number;
    y: number;
    dx: number;
    dy: number;
    color: string;
    trail: string[];
    territory: Set<string>;
    isDead: boolean;
  };
  territoryClaimed: number;
  timeSurvived: number;
  bestScore: number;
  isPlaying: boolean;
  isPaused: boolean;
  isGameOver: boolean;
  isWinner: boolean;
}

const GRID_SIZE = 10;
const COLS = 80;
const ROWS = 60;
const TOTAL_CELLS = COLS * ROWS;

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>({
    player: {
      x: 0,
      y: 0,
      dx: 1,
      dy: 0,
      color: "#00f0ff",
      trail: [],
      territory: new Set(["0,0"]),
      isDead: false,
    },
    territoryClaimed: 0,
    timeSurvived: 0,
    bestScore: 0,
    isPlaying: false,
    isPaused: false,
    isGameOver: false,
    isWinner: false,
  });

  // Load best score from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("territory-clash-best");
    if (saved) {
      setGameState((prev) => ({ ...prev, bestScore: parseFloat(saved) }));
    }
  }, []);

  const startGame = useCallback(() => {
    setGameState({
      player: {
        x: 0,
        y: 0,
        dx: 1,
        dy: 0,
        color: "#00f0ff",
        trail: [],
        territory: new Set(["0,0"]),
        isDead: false,
      },
      territoryClaimed: (1 / TOTAL_CELLS) * 100,
      timeSurvived: 0,
      bestScore: parseFloat(localStorage.getItem("territory-clash-best") || "0"),
      isPlaying: true,
      isPaused: false,
      isGameOver: false,
      isWinner: false,
    });
  }, []);

  const togglePause = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      isPaused: !prev.isPaused,
    }));
  }, []);

  const updateDirection = useCallback((dx: number, dy: number) => {
    setGameState((prev) => {
      // Prevent reversing direction
      if (prev.player.dx === -dx && prev.player.dy === -dy) {
        return prev;
      }

      // Play movement sound effect
      try {
        const moveSound = new Audio("/sounds/click.mp3");
        moveSound.volume = 0.3;
        moveSound.play().catch(() => { });
      } catch (e) { }

      return {
        ...prev,
        player: {
          ...prev.player,
          dx,
          dy,
        },
      };
    });
  }, []);

  const gameLoop = useCallback(() => {
    setGameState((prev) => {
      if (!prev.isPlaying || prev.isPaused || prev.player.isDead) {
        return prev;
      }

      const newX = (prev.player.x + prev.player.dx + COLS) % COLS;
      const newY = (prev.player.y + prev.player.dy + ROWS) % ROWS;
      const posKey = `${newX},${newY}`;

      // Check trail collision
      if (prev.player.trail.includes(posKey)) {
        const newBest = Math.max(prev.bestScore, prev.territoryClaimed);
        localStorage.setItem("territory-clash-best", newBest.toString());

        // Play game over sound
        try {
          const gameOverSound = new Audio("/sounds/click.mp3");
          gameOverSound.volume = 0.5;
          gameOverSound.play().catch(() => { });
        } catch (e) { }

        return {
          ...prev,
          player: { ...prev.player, isDead: true },
          isGameOver: true,
          bestScore: newBest,
        };
      }

      const newTrail = [...prev.player.trail, posKey];
      let newTerritory = new Set(prev.player.territory);
      let finalTrail = newTrail;

      // Check if returned to territory
      if (prev.player.territory.has(posKey) && newTrail.length > 1) {
        // Play territory claim sound
        try {
          const claimSound = new Audio("/sounds/click.mp3");
          claimSound.volume = 0.4;
          claimSound.play().catch(() => { });
        } catch (e) { }

        // Add all trail cells to territory
        newTrail.forEach((cell) => newTerritory.add(cell));
        finalTrail = [];
      }

      const newTerritoryPercent = (newTerritory.size / TOTAL_CELLS) * 100;

      // Check win condition
      if (newTerritoryPercent >= 100) {
        const newBest = Math.max(prev.bestScore, 100);
        localStorage.setItem("territory-clash-best", newBest.toString());

        // Play victory sound
        try {
          const winSound = new Audio("/sounds/click.mp3");
          winSound.volume = 0.6;
          winSound.play().catch(() => { });
        } catch (e) { }

        return {
          ...prev,
          player: { ...prev.player, isDead: true },
          isWinner: true,
          bestScore: newBest,
          territoryClaimed: 100,
        };
      }

      return {
        ...prev,
        player: {
          ...prev.player,
          x: newX,
          y: newY,
          trail: finalTrail,
          territory: newTerritory,
        },
        territoryClaimed: newTerritoryPercent,
      };
    });
  }, []);

  // Get difficulty from settings
  const { difficulty } = useGameSettings();

  // Calculate speed based on difficulty (1-3)
  // Easy (1): 100ms
  // Normal (2): 60ms
  // Hard (3): 30ms
  const getSpeedInterval = () => {
    // Linear interpolation: 100 -> 30 based on difficulty 1 -> 3
    // diff=1 -> 100
    // diff=2 -> 65
    // diff=3 -> 30
    return Math.max(30, 100 - (difficulty - 1) * 35);
  };

  // Game loop timer
  useEffect(() => {
    if (!gameState.isPlaying || gameState.isPaused || gameState.player.isDead) {
      return;
    }

    const interval = getSpeedInterval();
    const gameTimer = setInterval(gameLoop, interval);
    return () => clearInterval(gameTimer);
  }, [gameState.isPlaying, gameState.isPaused, gameState.player.isDead, gameLoop, difficulty]);

  // Time survived counter
  useEffect(() => {
    if (!gameState.isPlaying || gameState.isPaused || gameState.player.isDead) {
      return;
    }

    const timeTimer = setInterval(() => {
      setGameState((prev) => ({
        ...prev,
        timeSurvived: prev.timeSurvived + 1,
      }));
    }, 1000);

    return () => clearInterval(timeTimer);
  }, [gameState.isPlaying, gameState.isPaused, gameState.player.isDead]);

  return {
    gameState,
    startGame,
    togglePause,
    updateDirection,
    GRID_SIZE,
    COLS,
    ROWS,
  };
};
