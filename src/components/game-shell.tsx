'use client';

import { useMemo } from 'react';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import MinesGame from '@/components/games/mines-game';
import DragonTowersGame from '@/components/games/dragon-towers-game';
import BlackjackGame from '@/components/games/blackjack-game';
import RouletteGame from '@/components/games/roulette-game';
import LimboGame from '@/components/games/limbo-game';

const GameComponents: { [key: string]: React.FC<any> } = {
  mines: MinesGame,
  'dragon-towers': DragonTowersGame,
  blackjack: BlackjackGame,
  roulette: RouletteGame,
  limbo: LimboGame,
};

export default function GameShell({ gameId }: { gameId: string }) {
  const GameComponent = useMemo(() => GameComponents[gameId] || null, [gameId]);

  if (!GameComponent) {
    return (
        <div className="w-full h-96 flex items-center justify-center">
            <p>Game not found.</p>
        </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto">
        <GameComponent />
    </div>
  );
}
