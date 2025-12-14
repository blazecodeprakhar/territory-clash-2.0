import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Game Canvas Component
 * Renders the game grid, territory, trail, and player
 * All visuals are black & white except player head (red for visibility)
 * Includes territory claim flash animation effect
 */
interface GameCanvasProps {
  player: {
    x: number;
    y: number;
    color: string;
    trail: string[];
    territory: Set<string>;
  };
  gridSize: number;
  cols: number;
  rows: number;
  territoryClaimed: number;
}

export const GameCanvas = ({ player, gridSize, cols, rows, territoryClaimed }: GameCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prevTerritorySize = useRef(player.territory.size);
  const [showClaimEffect, setShowClaimEffect] = useState(false);

  // Detect territory claim and trigger flash effect
  useEffect(() => {
    // Check if territory was claimed (size increased)
    if (player.territory.size > prevTerritorySize.current && player.trail.length === 0) {
      setShowClaimEffect(true);
      setTimeout(() => {
        setShowClaimEffect(false);
      }, 500);
    }
    prevTerritorySize.current = player.territory.size;
  }, [player.territory.size, player.trail.length]);

  // Render game canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Theme-based colors (black & white only, except player head which is red for visibility)
    const isDark = document.documentElement.classList.contains('dark');
    const bgColor = isDark ? '#000000' : '#FFFFFF';
    const gridColor = isDark ? '#1A1A1A' : '#F0F0F0';
    const territoryColor = isDark ? '#FFFFFF' : '#000000';
    const trailColor = isDark ? '#FFFFFF' : '#000000';
    const playerColor = '#EF4444'; // Red for player visibility

    // Clear canvas with background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let i = 0; i <= cols; i++) {
      ctx.beginPath();
      ctx.moveTo(i * gridSize, 0);
      ctx.lineTo(i * gridSize, rows * gridSize);
      ctx.stroke();
    }
    for (let i = 0; i <= rows; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * gridSize);
      ctx.lineTo(cols * gridSize, i * gridSize);
      ctx.stroke();
    }

    // Draw claimed territory
    ctx.fillStyle = territoryColor;
    ctx.shadowBlur = showClaimEffect ? 20 : 0;
    ctx.shadowColor = territoryColor;
    for (let cell of player.territory) {
      const [x, y] = cell.split(',').map(Number);
      ctx.fillRect(x * gridSize, y * gridSize, gridSize, gridSize);
    }
    ctx.shadowBlur = 0;

    // Draw trail
    if (player.trail.length > 0) {
      for (let i = 0; i < player.trail.length; i++) {
        const cell = player.trail[i];
        const [x, y] = cell.split(',').map(Number);
        const alpha = 0.3 + (i / player.trail.length) * 0.5;
        ctx.fillStyle = trailColor + Math.floor(alpha * 255).toString(16).padStart(2, '0');
        ctx.fillRect(x * gridSize, y * gridSize, gridSize, gridSize);
      }
    }

    // Draw player head with red color for easy identification
    ctx.fillStyle = playerColor;
    ctx.shadowBlur = 10;
    ctx.shadowColor = playerColor;
    ctx.fillRect(player.x * gridSize + 2, player.y * gridSize + 2, gridSize - 4, gridSize - 4);
    ctx.shadowBlur = 0;
  }, [player, gridSize, cols, rows, showClaimEffect]);

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ 
        scale: showClaimEffect ? 1.02 : 1, 
        opacity: 1 
      }}
      transition={{ duration: 0.3 }}
      className="relative rounded-lg overflow-hidden border-2 border-border w-full"
    >
      <canvas
        ref={canvasRef}
        width={cols * gridSize}
        height={rows * gridSize}
        className="w-full h-auto bg-background touch-none rounded-lg"
        style={{ 
          maxWidth: '100%', 
          height: 'auto', 
          aspectRatio: `${cols}/${rows}`,
          minHeight: '300px' // Ensure minimum height on mobile
        }}
      />
      
      {/* Claim effect overlay */}
      {showClaimEffect && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 bg-secondary/10 pointer-events-none rounded-2xl"
        />
      )}
    </motion.div>
  );
};
