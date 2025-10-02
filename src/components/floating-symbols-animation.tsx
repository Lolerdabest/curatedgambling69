'use client';

import React, { useState, useEffect } from 'react';

type FloatingElement = {
  id: number;
  symbol: string;
  style: React.CSSProperties;
};

const symbols = ["♦","♥","♠","♣","💎","🎲","🍒"];

const FloatingSymbolsAnimation = () => {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    const createFloatingElement = () => {
      const id = Date.now() + Math.random();
      const symbol = symbols[Math.floor(Math.random() * symbols.length)];
      const element: FloatingElement = {
        id,
        symbol,
        style: {
          left: `${Math.random() * 100}vw`,
          animationDuration: `${5 + Math.random() * 6}s`,
          fontSize: `${24 + Math.random() * 20}px`,
        },
      };

      setElements(prev => [...prev, element]);

      setTimeout(() => {
        setElements(prev => prev.filter(e => e.id !== id));
      }, 12000);
    };

    const interval = setInterval(createFloatingElement, 600);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="background" className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {elements.map(el => (
        <div key={el.id} className="floating" style={el.style}>
          {el.symbol}
        </div>
      ))}
    </div>
  );
};

export default FloatingSymbolsAnimation;