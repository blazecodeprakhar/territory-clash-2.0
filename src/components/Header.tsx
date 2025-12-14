import { Home, Volume2, VolumeX, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  musicPlaying?: boolean;
  onMusicToggle?: () => void;
  isPaused?: boolean;
  onPauseToggle?: () => void;
  showGameControls?: boolean;
}

export const Header = ({
  musicPlaying,
  onMusicToggle,
  isPaused,
  onPauseToggle,
  showGameControls = false,
}: HeaderProps) => {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/")}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Home className="w-5 h-5" />
        </Button>

        <div className="flex items-center gap-3">
          {showGameControls && onPauseToggle && (
            <Button
              variant="outline"
              size="icon"
              onClick={onPauseToggle}
            >
              {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
            </Button>
          )}
          
          {onMusicToggle && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onMusicToggle}
              title={musicPlaying ? "Music On" : "Music Off"}
              className={musicPlaying ? "text-foreground" : "text-muted-foreground"}
            >
              {musicPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              <span className="sr-only">{musicPlaying ? "Music On" : "Music Off"}</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};
