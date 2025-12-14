import { motion } from "framer-motion";
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Mobile Controls Component
 * Provides an ergonomic Cross D-Pad for mobile gameplay
 * Adapts color to light/dark mode
 */
interface MobileControlsProps {
  onDirection: (dx: number, dy: number) => void;
  isPlaying: boolean;
  isPaused: boolean;
  isDead: boolean;
}

export const MobileControls = ({ onDirection, isPlaying, isPaused, isDead }: MobileControlsProps) => {
  const isDisabled = !isPlaying || isPaused || isDead;

  const handleDirection = (dx: number, dy: number) => {
    if (!isDisabled) {
      onDirection(dx, dy);
      // Trigger haptic feedback if available
      if (navigator.vibrate) navigator.vibrate(10);
    }
  };

  const DPadButton = ({
    direction,
    icon: Icon,
    onClick,
    className
  }: {
    direction: string;
    icon: any;
    onClick: () => void;
    className?: string;
  }) => (
    <button
      onClick={onClick}
      disabled={isDisabled}
      aria-label={`Move ${direction}`}
      className={cn(
        "relative flex items-center justify-center bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 active:bg-gray-300 dark:active:bg-gray-700 transition-colors shadow-sm focus:outline-none touch-manipulation tap-highlight-transparent",
        isDisabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <Icon className="w-8 h-8" strokeWidth={3} />
    </button>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-center items-center w-full select-none"
    >
      <div className="relative w-48 h-48">
        {/* Cross D-Pad Container */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">

          {/* Vertical Arm */}
          <div className="flex flex-col h-full w-16">
            <DPadButton
              direction="Up"
              icon={ChevronUp}
              onClick={() => handleDirection(0, -1)}
              className="flex-1 rounded-t-xl border-b border-gray-300 dark:border-gray-700"
            />
            {/* Center spacing (hidden behind horizontal arm) */}
            <div className="h-16 bg-gray-200 dark:bg-gray-800 z-10">
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-gray-400/30 dark:bg-gray-600/30"></div>
              </div>
            </div>
            <DPadButton
              direction="Down"
              icon={ChevronDown}
              onClick={() => handleDirection(0, 1)}
              className="flex-1 rounded-b-xl border-t border-gray-300 dark:border-gray-700"
            />
          </div>

          {/* Horizontal Arm overlay */}
          <div className="absolute top-1/2 left-0 w-full h-16 -translate-y-1/2 flex">
            <DPadButton
              direction="Left"
              icon={ChevronLeft}
              onClick={() => handleDirection(-1, 0)}
              className="flex-1 rounded-l-xl border-r border-gray-300 dark:border-gray-700"
            />
            {/* Center filler to cover the gap */}
            <div className="w-16 pointer-events-none"></div>
            <DPadButton
              direction="Right"
              icon={ChevronRight}
              onClick={() => handleDirection(1, 0)}
              className="flex-1 rounded-r-xl border-l border-gray-300 dark:border-gray-700"
            />
          </div>

        </div>
      </div>
    </motion.div>
  );
};
