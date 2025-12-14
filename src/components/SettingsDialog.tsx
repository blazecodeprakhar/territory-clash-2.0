import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useGameSettings } from "@/hooks/useGameSettings";

interface SettingsDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Settings Dialog Component
 * Provides controls for music, sound effects, and game difficulty
 * Difficulty slider is smooth with 0.5 step increments
 */
export const SettingsDialog = ({ open, onOpenChange }: SettingsDialogProps) => {
  const { musicEnabled, effectsEnabled, difficulty, toggleMusic, toggleEffects, setDifficulty } =
    useGameSettings();

  // Map difficulty value to user-friendly labels
  const getDifficultyLabel = (value: number) => {
    if (value <= 1.25) return "Easy";
    if (value <= 1.75) return "Easy-Normal";
    if (value <= 2.25) return "Normal";
    if (value <= 2.75) return "Normal-Hard";
    return "Hard";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="flex items-center justify-between">
            <label htmlFor="music" className="text-sm font-medium">
              Music
            </label>
            <Switch id="music" checked={musicEnabled} onCheckedChange={toggleMusic} />
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="effects" className="text-sm font-medium">
              Sound Effects
            </label>
            <Switch id="effects" checked={effectsEnabled} onCheckedChange={toggleEffects} />
          </div>

          {/* Difficulty Slider - smoother with more granular control */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="difficulty" className="text-sm font-medium">
                Difficulty (Speed)
              </label>
              <span className="text-sm text-muted-foreground">{getDifficultyLabel(difficulty)}</span>
            </div>
            <Slider
              id="difficulty"
              min={1}
              max={3}
              step={0.5}
              value={[difficulty]}
              onValueChange={(value) => setDifficulty(value[0])}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Easy</span>
              <span>Normal</span>
              <span>Hard</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
