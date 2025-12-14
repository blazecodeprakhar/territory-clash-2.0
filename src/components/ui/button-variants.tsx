import { cva } from "class-variance-authority";

export const neonButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        neon: "bg-primary text-primary-foreground hover:bg-primary/90 glow-neon hover:glow-intense",
        cyan: "bg-secondary text-secondary-foreground hover:bg-secondary/90 glow-cyan hover:scale-105",
        ghost: "border-2 border-primary text-primary hover:bg-primary/10 hover:glow-neon",
        outline: "border-2 border-secondary text-secondary hover:bg-secondary/10 hover:glow-cyan",
        danger: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-base",
        xl: "h-16 px-10 text-lg",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "neon",
      size: "default",
    },
  }
);
