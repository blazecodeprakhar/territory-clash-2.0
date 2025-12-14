import { useEffect, useState, useRef } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HUD } from "@/components/HUD";
import { GameCanvas } from "@/components/GameCanvas";
import { GameOverScreen } from "@/components/GameOverScreen";
import { MobileControls } from "@/components/MobileControls";
import { useGameState } from "@/hooks/useGameState";
import { CustomCursor } from "@/components/CustomCursor";
import { useGameSettings } from "@/hooks/useGameSettings";
import { motion } from "framer-motion";

const Game = () => {
  const { gameState, startGame, togglePause, updateDirection, GRID_SIZE, COLS, ROWS } = useGameState();
  const { musicEnabled, effectsEnabled } = useGameSettings();
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const clickSoundRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Auto-start game on mount
    startGame();

    // Setup background music from CDN
    const audio = new Audio("https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3");
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;

    // Setup click/selection sound effect
    const clickSound = new Audio("/sounds/click.mp3");
    clickSound.volume = 0.5;
    clickSoundRef.current = clickSound;

    // Auto-play music if enabled in settings
    if (musicEnabled) {
      audio.play().catch(() => console.log("Audio autoplay prevented by browser"));
      setMusicPlaying(true);
    }

    return () => {
      audio.pause();
    };
  }, [musicEnabled]);

  // Stop music on game over/win
  useEffect(() => {
    if (gameState.isGameOver || gameState.isWinner) {
      if (audioRef.current && musicPlaying) {
        audioRef.current.pause();
        setMusicPlaying(false);
      }
    }
  }, [gameState.isGameOver, gameState.isWinner]);

  // Restart music when game restarts
  useEffect(() => {
    if (gameState.isPlaying && !gameState.isGameOver && !gameState.isWinner && musicEnabled) {
      if (audioRef.current && !musicPlaying) {
        audioRef.current.play().catch(() => { });
        setMusicPlaying(true);
      }
    }
  }, [gameState.isPlaying, musicEnabled]);

  // Keyboard controls for desktop gameplay
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!gameState.isPlaying || gameState.isPaused || gameState.player.isDead) return;

      // Arrow keys and WASD support
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          e.preventDefault();
          updateDirection(0, -1);
          break;
        case "ArrowDown":
        case "s":
        case "S":
          e.preventDefault();
          updateDirection(0, 1);
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          e.preventDefault();
          updateDirection(-1, 0);
          break;
        case "ArrowRight":
        case "d":
        case "D":
          e.preventDefault();
          updateDirection(1, 0);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameState.isPlaying, gameState.isPaused, gameState.player.isDead, updateDirection]);

  // Toggle music playback
  const handleMusicToggle = () => {
    if (audioRef.current && musicEnabled) {
      if (musicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          console.log("Audio play prevented by browser");
        });
      }
      setMusicPlaying(!musicPlaying);
    }
  };

  // Play click/selection sound effect
  const playClickSound = () => {
    if (clickSoundRef.current && effectsEnabled) {
      clickSoundRef.current.currentTime = 0;
      clickSoundRef.current.play().catch(() => { });
    }
  };

  // Restart game handler
  const handleRestart = () => {
    startGame();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <CustomCursor />
      <Header
        musicPlaying={musicPlaying}
        onMusicToggle={handleMusicToggle}
        isPaused={gameState.isPaused}
        onPauseToggle={togglePause}
        showGameControls={true}
      />

      {/* Main game area - larger on mobile, better spacing */}
      <main className="flex-1 container mx-auto px-2 sm:px-4 pt-20 sm:pt-24 pb-40 md:pb-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="max-w-full sm:max-w-4xl mx-auto"
        >
          <HUD
            territoryClaimed={gameState.territoryClaimed}
            timeSurvived={gameState.timeSurvived}
            bestScore={gameState.bestScore}
          />

          <GameCanvas
            player={gameState.player}
            gridSize={GRID_SIZE}
            cols={COLS}
            rows={ROWS}
            territoryClaimed={gameState.territoryClaimed}
          />

          {gameState.isPaused && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-6"
            >
              <p className="text-2xl font-bold text-primary text-glow">PAUSED</p>
            </motion.div>
          )}

          {/* Mobile Controls - Placed directly under game canvas */}
          <div className="mt-8 mb-4 md:hidden">
            <MobileControls
              onDirection={updateDirection}
              isPlaying={gameState.isPlaying}
              isPaused={gameState.isPaused}
              isDead={gameState.player.isDead}
            />
          </div>
        </motion.div>
      </main>

      {(gameState.isGameOver || gameState.isWinner) && (
        <GameOverScreen
          isWinner={gameState.isWinner}
          territoryClaimed={gameState.territoryClaimed}
          timeSurvived={gameState.timeSurvived}
          bestScore={gameState.bestScore}
          onRestart={handleRestart}
        />
      )}

      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
};

export default Game;
