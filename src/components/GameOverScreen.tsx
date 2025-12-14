import { motion } from "framer-motion";
import { Trophy, X, RotateCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface GameOverScreenProps {
  isWinner: boolean;
  territoryClaimed: number;
  timeSurvived: number;
  bestScore: number;
  onRestart: () => void;
}

export const GameOverScreen = ({
  isWinner,
  territoryClaimed,
  timeSurvived,
  bestScore,
  onRestart,
}: GameOverScreenProps) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-lg flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-card/95 backdrop-blur-md rounded-2xl p-6 md:p-8 max-w-md w-full mx-4 border-2 border-foreground shadow-2xl"
      >
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="text-center mb-6"
        >
          {isWinner ? (
            <>
              <Trophy className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-foreground" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Victory!</h2>
              <p className="text-sm md:text-base text-foreground/70">You dominated the territory!</p>
            </>
          ) : (
            <>
              <X className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-foreground" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Game Over</h2>
              <p className="text-sm md:text-base text-foreground/70">Better luck next time!</p>
            </>
          )}
        </motion.div>

        <div className="space-y-3 md:space-y-4 mb-6">
          <div className="flex justify-between items-center p-3 md:p-4 bg-background/50 rounded-lg border border-foreground/20">
            <span className="text-sm md:text-base text-foreground/80 font-semibold">Territory Claimed</span>
            <span className="text-xl md:text-2xl font-bold text-foreground">{territoryClaimed.toFixed(1)}%</span>
          </div>
          <div className="flex justify-between items-center p-3 md:p-4 bg-background/50 rounded-lg border border-foreground/20">
            <span className="text-sm md:text-base text-foreground/80 font-semibold">Time Survived</span>
            <span className="text-xl md:text-2xl font-bold text-foreground">{timeSurvived}s</span>
          </div>
          <div className="flex justify-between items-center p-3 md:p-4 bg-background/50 rounded-lg border border-foreground/20">
            <span className="text-sm md:text-base text-foreground/80 font-semibold">Best Score</span>
            <span className="text-xl md:text-2xl font-bold text-foreground">{bestScore.toFixed(1)}%</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <Button
            onClick={onRestart}
            size="lg"
            className="w-full py-6 text-base md:text-lg font-semibold bg-foreground text-background hover:bg-foreground/90 order-1 rounded-xl shadow-md"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Play Again
          </Button>

          <Button
            onClick={() => navigate("/")}
            variant="outline"
            size="lg"
            className="w-full py-6 text-base md:text-lg font-semibold border-2 border-foreground order-2 rounded-xl"
          >
            <Home className="w-5 h-5 mr-2" />
            Home
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};
