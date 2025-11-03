import React, { useEffect, useRef } from 'react';

const Equalizer: React.FC = () => {
  const barsRef = useRef<HTMLDivElement[]>([]);
  // FIX: Initialize useRef with a value (e.g., null) to fix the TypeScript error.
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const animate = () => {
      barsRef.current.forEach(bar => {
        if (bar) {
          const height = 6 + Math.random() * 22;
          bar.style.height = `${height}px`;
        }
      });
      animationFrameId.current = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return (
    <div className="flex gap-1 items-end h-7 ml-2">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          ref={el => { if (el) barsRef.current[i] = el; }}
          className="w-1.5 bg-orange-500/80 dark:bg-orange-500/50 rounded-full"
          style={{ height: '6px', transition: 'height 0.2s ease-in-out' }}
        />
      ))}
    </div>
  );
};

export default Equalizer;