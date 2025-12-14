import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, BookOpen, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { Instructions } from "@/components/Instructions";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { SettingsDialog } from "@/components/SettingsDialog";
import { AuroraText } from "@/components/ui/aurora-text";

const Index = () => {
  const navigate = useNavigate();
  const [showInstructions, setShowInstructions] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="h-screen bg-background flex flex-col transition-colors relative overflow-hidden">
      <CustomCursor />
      <AuroraBackground />

      {/* Top Controls - Settings and Theme Toggle */}
      <div className="absolute top-3 right-3 md:top-4 md:right-4 z-50 flex items-center gap-2">
        {/* Settings Button */}
        <Button
          onClick={() => setShowSettings(true)}
          variant="ghost"
          size="icon"
          className="w-9 h-9 hover:bg-transparent transition-all rounded-full p-2"
        >
          <Settings className="w-5 h-5 text-foreground" />
        </Button>

        {/* Theme Toggle */}
        <AnimatedThemeToggler />
      </div>

      {/* Main Content - Fills remaining space */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 relative z-10">
        {/* Aurora Title - Stacked */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-center w-full"
        >
          <AuroraText
            lines={["Territory", "Clash"]}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight"
          />
          <p className="text-base md:text-xl lg:text-2xl text-foreground/70 font-light mt-4">
            Conquer. Defend. Dominate.
          </p>
          <p className="text-[10px] md:text-xs text-foreground/50 mt-2">
            By BlazeForge Studios - Founder: Prakhar Yadav
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col gap-2.5 w-full max-w-xs mt-6 md:mt-8"
        >
          <Button
            onClick={() => navigate("/game")}
            size="lg"
            className="text-base md:text-lg py-5 md:py-6 rounded-full hover:scale-105 transition-all duration-300 bg-foreground text-background w-full font-semibold"
          >
            <Play className="w-5 h-5 mr-2" />
            Play Now
          </Button>

          <Button
            onClick={() => setShowInstructions(true)}
            variant="outline"
            size="lg"
            className="text-base md:text-lg py-5 md:py-6 rounded-full hover:scale-105 transition-all duration-300 border-2 border-foreground/50 w-full"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            How to Play
          </Button>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center text-foreground/60 max-w-sm text-xs md:text-sm font-light mt-4 md:mt-6 px-4"
        >
          Every move counts. Capture territory, avoid your trail, and claim victory.
        </motion.p>
      </main>

      {/* Compact Footer */}
      <footer className="py-2 md:py-3 text-center text-[10px] md:text-xs text-foreground/40 relative z-10">
        <a
          href="https://territory-clash.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground/60 transition-colors font-mono"
        >
          v1.0
        </a>
        <span className="mx-2">•</span>
        <span>© 2025 BlazeForge Studios</span>
      </footer>

      <Instructions isOpen={showInstructions} onClose={() => setShowInstructions(false)} />
      <SettingsDialog open={showSettings} onOpenChange={setShowSettings} />
    </div>
  );
};

export default Index;
