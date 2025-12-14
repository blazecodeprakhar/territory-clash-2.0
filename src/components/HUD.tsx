import { motion } from "framer-motion";
import { Trophy, Clock, MapPin } from "lucide-react";

interface HUDProps {
  territoryClaimed: number;
  timeSurvived: number;
  bestScore: number;
}

export const HUD = ({ territoryClaimed, timeSurvived, bestScore }: HUDProps) => {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="grid grid-cols-3 gap-2 md:gap-4 justify-center mb-4 md:mb-6 w-full max-w-md mx-auto px-2"
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-card/90 backdrop-blur-sm border-2 border-foreground/20 rounded-lg md:rounded-xl p-2 md:p-4"
      >
        <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-1">
          <MapPin className="w-3 h-3 md:w-4 md:h-4 text-foreground" />
          <span className="text-[10px] md:text-xs text-foreground/70 uppercase tracking-wider font-semibold">Territory</span>
        </div>
        <div className="text-lg md:text-2xl font-bold text-foreground">{territoryClaimed.toFixed(1)}%</div>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-card/90 backdrop-blur-sm border-2 border-foreground/20 rounded-lg md:rounded-xl p-2 md:p-4"
      >
        <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-1">
          <Clock className="w-3 h-3 md:w-4 md:h-4 text-foreground" />
          <span className="text-[10px] md:text-xs text-foreground/70 uppercase tracking-wider font-semibold">Time</span>
        </div>
        <div className="text-lg md:text-2xl font-bold text-foreground">{timeSurvived}s</div>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-card/90 backdrop-blur-sm border-2 border-foreground/20 rounded-lg md:rounded-xl p-2 md:p-4"
      >
        <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-1">
          <Trophy className="w-3 h-3 md:w-4 md:h-4 text-foreground" />
          <span className="text-[10px] md:text-xs text-foreground/70 uppercase tracking-wider font-semibold">Best</span>
        </div>
        <div className="text-lg md:text-2xl font-bold text-foreground">{bestScore.toFixed(1)}%</div>
      </motion.div>
    </motion.div>
  );
};
