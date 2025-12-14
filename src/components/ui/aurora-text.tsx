import { useEffect, useRef } from 'react';

interface AuroraTextProps {
  lines: string[];
  className?: string;
}

/**
 * Aurora Text Effect Component
 * Creates an animated gradient text effect that responds to mouse movement
 * Supports multiple lines for stacked text display
 */
export const AuroraText = ({ lines, className = "" }: AuroraTextProps) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const auroraTextRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const stars = starsRef.current;
    const auroraText = auroraTextRef.current;

    if (!hero || !stars || !auroraText) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { offsetWidth, offsetHeight } = hero;
      
      // Calculate normalized mouse position (-1 to 1)
      const x = (clientX / offsetWidth - 0.5) * 2;
      const y = (clientY / offsetHeight - 0.5) * 2;

      // Parallax effect for stars background
      stars.style.transform = `translateX(${x * -20}px) translateY(${y * -20}px)`;
      
      // Shift aurora gradient based on mouse position
      const bgPosX = 50 + x * 20;
      const bgPosY = 50 + y * 20;
      auroraText.style.backgroundPosition = `${bgPosX}% ${bgPosY}%`;
    };

    hero.addEventListener('mousemove', handleMouseMove);

    return () => {
      hero.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div ref={heroRef} className="relative w-full">
      <div ref={starsRef} className="stars-field"></div>
      <h1 
        ref={auroraTextRef} 
        className={`aurora-text flex flex-col items-center leading-[0.85] ${className}`}
      >
        {lines.map((line, index) => (
          <span key={index}>{line}</span>
        ))}
      </h1>
    </div>
  );
};
