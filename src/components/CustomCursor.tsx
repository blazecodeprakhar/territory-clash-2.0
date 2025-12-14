import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Custom Cursor Component
 * Provides a black/white custom cursor that scales on hover over clickable elements
 */
export const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isMobile, setIsMobile] = useState(true); // Default to true to prevent flash

  useEffect(() => {
    // Detect if device is mobile/touch - check multiple conditions
    const checkMobile = () => {
      const isTouchDevice = 
        'ontouchstart' in window || 
        navigator.maxTouchPoints > 0 ||
        window.matchMedia("(hover: none)").matches ||
        window.matchMedia("(pointer: coarse)").matches ||
        window.innerWidth < 768;
      
      setIsMobile(isTouchDevice);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      // Detect clickable elements
      const isClickable = 
        window.getComputedStyle(target).cursor === "pointer" ||
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") !== null ||
        target.closest("a") !== null;
      
      setIsPointer(isClickable);
    };

    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  // Hide cursor on mobile
  if (isMobile) return null;

  return (
    <>
      {/* Main cursor ring - white in dark mode, black in light mode */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 rounded-full border-2 pointer-events-none z-[99999]"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          borderColor: 'currentColor',
        }}
        animate={{
          scale: isPointer ? 1.5 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      />
      
      {/* Glow effect */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 rounded-full pointer-events-none z-[99999]"
        style={{
          left: mousePosition.x - 24,
          top: mousePosition.y - 24,
          background: `radial-gradient(circle, hsl(var(--foreground) / 0.2) 0%, transparent 70%)`,
        }}
        animate={{
          scale: isPointer ? 1.2 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
      />
      
      {/* Colored dot for visibility */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-foreground pointer-events-none z-[99999]"
        style={{
          left: mousePosition.x - 4,
          top: mousePosition.y - 4,
        }}
      />
    </>
  );
};
