import React, { useEffect, useState } from 'react';

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const heartSymbols = ['💖', '❤️', '💕', '💗', '✨', '🌹'];
    const generatedHearts = Array.from({ length: 18 }).map((_, index) => ({
      id: index,
      symbol: heartSymbols[Math.floor(Math.random() * heartSymbols.length)],
      left: `${Math.random() * 95}%`,
      size: `${Math.random() * 1.5 + 0.8}rem`,
      duration: `${Math.random() * 8 + 6}s`,
      delay: `${Math.random() * 5}s`,
      opacity: Math.random() * 0.5 + 0.3
    }));
    setHearts(generatedHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute animate-float-up text-rose-500/70 select-none drop-shadow-[0_0_8px_rgba(244,63,94,0.5)]"
          style={{
            left: h.left,
            fontSize: h.size,
            animationDuration: h.duration,
            animationDelay: h.delay,
            opacity: h.opacity
          }}
        >
          {h.symbol}
        </div>
      ))}
    </div>
  );
}
