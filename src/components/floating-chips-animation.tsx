'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

type Chip = {
  id: number;
  style: React.CSSProperties;
  className: string;
};

const FloatingChipsAnimation = () => {
  const [chips, setChips] = useState<Chip[]>([]);

  useEffect(() => {
    const createChip = () => {
      const id = Date.now() + Math.random();
      const isRed = Math.random() > 0.5;
      const chip: Chip = {
        id,
        style: {
          left: `${Math.random() * 100}vw`,
          animationDuration: `${5 + Math.random() * 10}s`,
          animationDelay: `${Math.random() * 2}s`,
        },
        className: cn('chip', isRed ? 'chip-red' : 'chip-green'),
      };

      setChips(prevChips => [...prevChips, chip]);

      // Remove the chip after its animation is likely over
      setTimeout(() => {
        setChips(prevChips => prevChips.filter(c => c.id !== id));
      }, 15000);
    };

    const interval = setInterval(createChip, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {chips.map(chip => (
        <div key={chip.id} className={chip.className} style={chip.style}>
          ♦
        </div>
      ))}
    </div>
  );
};

export default FloatingChipsAnimation;
