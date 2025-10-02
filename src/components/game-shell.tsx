'use client';

import { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { BetForm } from '@/components/bet-form';
import { AccessCodeForm } from '@/components/access-code-form';
import { Skeleton } from '@/components/ui/skeleton';

const LoadingComponent = () => (
    <div className="w-full h-96 flex items-center justify-center">
        <Skeleton className="w-full h-full" />
    </div>
);

const GameComponents: { [key: string]: React.FC<any> } = {
  mines: dynamic(() => import('@/components/games/mines-game'), { loading: LoadingComponent }),
  'dragon-towers': dynamic(() => import('@/components/games/dragon-towers-game'), { loading: LoadingComponent }),
  blackjack: dynamic(() => import('@/components/games/blackjack-game'), { loading: LoadingComponent }),
  roulette: dynamic(() => import('@/components/games/roulette-game'), { loading: LoadingComponent }),
  limbo: dynamic(() => import('@/components/games/limbo-game'), { loading: LoadingComponent }),
};

export default function GameShell({ gameId }: { gameId: string }) {
  const [hasAccess, setHasAccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedCode = localStorage.getItem(`access_code_${gameId}`);
    if (storedCode === `${gameId}-123`) {
      setHasAccess(true);
    }
    setIsLoading(false);
  }, [gameId]);

  const GameComponent = useMemo(() => GameComponents[gameId] || null, [gameId]);

  const handleAccessGranted = () => {
    localStorage.setItem(`access_code_${gameId}`, `${gameId}-123`);
    setHasAccess(true);
  };

  if (isLoading) {
    return <LoadingComponent />;
  }

  if (hasAccess && GameComponent) {
    return <GameComponent />;
  }

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-card p-6 rounded-lg border">
        <h2 className="text-2xl font-bold mb-4">Place Your Bet</h2>
        <BetForm gameId={gameId} />
      </div>
      <div className="bg-card p-6 rounded-lg border">
        <h2 className="text-2xl font-bold mb-4">Enter Access Code</h2>
        <p className="text-muted-foreground mb-4">
          Already paid? Enter the code you received on Discord to start playing.
        </p>
        <AccessCodeForm gameId={gameId} onAccessGranted={handleAccessGranted} />
      </div>
    </div>
  );
}
