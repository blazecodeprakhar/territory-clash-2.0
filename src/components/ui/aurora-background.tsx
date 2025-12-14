import React, { useEffect, useRef } from 'react';

export const AuroraBackground = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const stars = starsRef.current;

    if (!hero || !stars) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { offsetWidth, offsetHeight } = hero;
      
      const x = (clientX / offsetWidth - 0.5) * 2;
      const y = (clientY / offsetHeight - 0.5) * 2;

      stars.style.transform = `translateX(${x * -20}px) translateY(${y * -20}px)`;
    };

    hero.addEventListener('mousemove', handleMouseMove);

    return () => {
      hero.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div ref={heroRef} className="fixed inset-0 overflow-hidden pointer-events-none">
      <div ref={starsRef} className="stars-field"></div>
      <div className="aurora-gradient"></div>
    </div>
  );
};
