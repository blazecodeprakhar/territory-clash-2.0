import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";

interface InstructionsProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Instructions = ({ isOpen, onClose }: InstructionsProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">How to Play</DialogTitle>
          <DialogDescription className="sr-only">
            Learn how to play Territory Clash
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-6">
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-foreground text-background flex items-center justify-center text-sm">1</span>
                Move Your Block
              </h3>
              <p className="ml-8 text-muted-foreground">Use <kbd className="px-2 py-1 bg-muted rounded text-foreground">Arrow Keys</kbd> or <kbd className="px-2 py-1 bg-muted rounded text-foreground">WASD</kbd> to control your block.</p>
              <div className="flex gap-2 mt-3 ml-8">
                <ArrowUp className="w-5 h-5" />
                <ArrowDown className="w-5 h-5" />
                <ArrowLeft className="w-5 h-5" />
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-foreground text-background flex items-center justify-center text-sm">2</span>
                Claim Territory
              </h3>
              <p className="ml-8 text-muted-foreground">Leave your base to draw a trail. Loop back to your territory to capture everything inside.</p>
            </div>

            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-foreground text-background flex items-center justify-center text-sm">3</span>
                Avoid Your Trail
              </h3>
              <p className="ml-8 text-muted-foreground">Don't touch your own trail before returning to base — or you're instantly eliminated.</p>
            </div>

            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-foreground text-background flex items-center justify-center text-sm">4</span>
                Strategy
              </h3>
              <p className="ml-8 text-muted-foreground">Every move is a risk vs reward decision. Go for small safe captures or big risky loops that could double your territory.</p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
