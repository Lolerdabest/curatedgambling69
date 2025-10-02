'use client';

import { useState, useMemo, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Gem, Skull } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const TOWER_LEVELS = 8;
const TILES_PER_LEVEL = 4;

type TileState = 'hidden' | 'gem' | 'skull';

const DragonTowersGame = ({ onGameEnd, betAmount: initialBetAmount = 10 }: { onGameEnd: (result: { win: boolean, details: string }) => void, betAmount?: number }) => {
  const [gameState, setGameState] = useState<'playing' | 'busted'>('playing');
  const [currentLevel, setCurrentLevel] = useState(0);
  const [revealedTiles, setRevealedTiles] = useState<{[key: string]: TileState}>({});
  const [skullPositions, setSkullPositions] = useState<number[]>([]);
  
  const { toast } = useToast();

  const multipliers = [1.2, 1.5, 2, 2.8, 4, 6, 9, 15];
  const currentMultiplier = useMemo(() => multipliers[currentLevel-1] || 1, [currentLevel]);
  const potentialWinnings = useMemo(() => (initialBetAmount * currentMultiplier).toFixed(2), [initialBetAmount, currentMultiplier]);

  const startGame = useCallback(() => {
    const newSkulls = Array.from({ length: TOWER_LEVELS }, () => Math.floor(Math.random() * TILES_PER_LEVEL));
    setSkullPositions(newSkulls);
    setCurrentLevel(0);
    setRevealedTiles({});
    setGameState('playing');
  }, []);

  useState(startGame);

  const handleTileClick = (levelIndex: number, tileIndex: number) => {
    if (gameState !== 'playing' || levelIndex !== currentLevel) return;

    const key = `${levelIndex}-${tileIndex}`;
    const newRevealed = {...revealedTiles};
    
    if (skullPositions[levelIndex] === tileIndex) {
      newRevealed[key] = 'skull';
      setRevealedTiles(newRevealed);
      setGameState('busted');
      toast({
        title: 'You Fell!',
        description: `You hit a skull and lost your bet of $${initialBetAmount}.`,
        variant: 'destructive',
      });
      setTimeout(() => onGameEnd({ win: false, details: `Busted at level ${currentLevel + 1}` }), 2000);
    } else {
      newRevealed[key] = 'gem';
      setRevealedTiles(newRevealed);
      
      if(levelIndex === TOWER_LEVELS - 1) {
          setGameState('busted'); // End the game
          const details = `Reached the top! Won ${potentialWinnings} with a ${currentMultiplier}x multiplier.`;
          toast({
            title: 'You Reached the Top!',
            description: `You won $${potentialWinnings}!`,
          });
          setTimeout(() => onGameEnd({ win: true, details }), 2000);
      } else {
        setCurrentLevel(prev => prev + 1);
      }
    }
  };

  const cashOut = () => {
    if(currentLevel === 0 || gameState !== 'playing') return;
    const details = `Cashed out at level ${currentLevel} for a ${currentMultiplier}x multiplier, winning $${potentialWinnings}.`;
    toast({
        title: 'Cashed Out!',
        description: `You won $${potentialWinnings}!`,
    });
    setGameState('busted'); // To disable further play
    setTimeout(() => onGameEnd({ win: true, details }), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 bg-card-foreground/5 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-center">Game Status</h3>
            {gameState === 'playing' && (
             <div className="space-y-4 text-center">
                <div>
                    <p className="text-muted-foreground">Bet Amount</p>
                    <p className="text-lg font-bold">${initialBetAmount}</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Current Level</p>
                    <p className="text-2xl font-bold">{currentLevel + 1} / {TOWER_LEVELS}</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Multiplier</p>
                    <p className="text-2xl font-bold text-primary">{currentMultiplier}x</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Potential Winnings</p>
                    <p className="text-2xl font-bold">${potentialWinnings}</p>
                </div>
                <Button className="w-full" onClick={cashOut} disabled={currentLevel === 0}>Cash Out</Button>
            </div>
          )}
          {gameState === 'busted' && (
            <div className="space-y-4 text-center">
                <p className="text-2xl font-bold text-destructive">Game Over</p>
                <p>Returning to betting screen...</p>
            </div>
          )}
        </div>
        <div className="md:col-span-2 flex flex-col-reverse gap-2">
          {Array.from({ length: TOWER_LEVELS }).map((_, levelIndex) => (
            <div key={levelIndex} className={cn("grid grid-cols-4 gap-2", gameState === 'playing' && currentLevel === levelIndex && 'animate-pulse')}>
              {Array.from({ length: TILES_PER_LEVEL }).map((_, tileIndex) => {
                const tileState = revealedTiles[`${levelIndex}-${tileIndex}`];
                return (
                  <button
                    key={tileIndex}
                    onClick={() => handleTileClick(levelIndex, tileIndex)}
                    disabled={gameState !== 'playing' || currentLevel !== levelIndex}
                    className={cn(
                      "w-full aspect-square rounded-md flex items-center justify-center transition-all duration-300",
                      "bg-muted",
                      gameState === 'playing' && currentLevel === levelIndex && "cursor-pointer hover:bg-accent",
                      tileState === 'gem' && "!bg-primary/50",
                      tileState === 'skull' && "!bg-destructive/50",
                    )}
                  >
                    {tileState === 'gem' && <Gem className="w-8 h-8 text-primary-foreground" />}
                    {tileState === 'skull' && <Skull className="w-8 h-8 text-destructive-foreground" />}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>
  );
};

export default DragonTowersGame;
