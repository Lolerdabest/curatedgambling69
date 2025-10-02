'use client';

import { useState, useMemo, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Gem, Skull } from 'lucide-react';

const TOWER_LEVELS = 8;
const TILES_PER_LEVEL = 4;

type TileState = 'hidden' | 'gem' | 'skull';

const DragonTowersGame = () => {
  const [betAmount, setBetAmount] = useState(10);
  const [gameState, setGameState] = useState<'betting' | 'playing' | 'busted'>('betting');
  const [currentLevel, setCurrentLevel] = useState(0);
  const [revealedTiles, setRevealedTiles] = useState<{[key: string]: TileState}>({});
  const [skullPositions, setSkullPositions] = useState<number[]>([]);
  
  const multipliers = [1.2, 1.5, 2, 2.8, 4, 6, 9, 15];
  const currentMultiplier = useMemo(() => multipliers[currentLevel-1] || 1, [currentLevel]);
  const potentialWinnings = useMemo(() => (betAmount * currentMultiplier).toFixed(2), [betAmount, currentMultiplier]);

  const startGame = useCallback(() => {
    const newSkulls = Array.from({ length: TOWER_LEVELS }, () => Math.floor(Math.random() * TILES_PER_LEVEL));
    setSkullPositions(newSkulls);
    setCurrentLevel(0);
    setRevealedTiles({});
    setGameState('playing');
  }, []);

  const handleTileClick = (levelIndex: number, tileIndex: number) => {
    if (gameState !== 'playing' || levelIndex !== currentLevel) return;

    const key = `${levelIndex}-${tileIndex}`;
    const newRevealed = {...revealedTiles};
    
    if (skullPositions[levelIndex] === tileIndex) {
      newRevealed[key] = 'skull';
      setRevealedTiles(newRevealed);
      setGameState('busted');
    } else {
      newRevealed[key] = 'gem';
      setRevealedTiles(newRevealed);
      setCurrentLevel(prev => prev + 1);
      if(levelIndex === TOWER_LEVELS - 1) {
          // You won
          alert(`You reached the top and won ${potentialWinnings}!`);
          setGameState('betting');
      }
    }
  };

  const cashOut = () => {
    if(currentLevel === 0) return;
    alert(`You cashed out and won ${potentialWinnings}!`);
    setGameState('betting');
  };

  const resetGame = () => {
    setGameState('betting');
  };

  return (
    <Card className="w-full max-w-4xl mx-auto border-primary shadow-lg shadow-primary/10">
      <CardHeader>
        <CardTitle className="text-center text-3xl font-bold">Dragon Towers</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 bg-card-foreground/5 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-4 text-center">Controls</h3>
          {gameState === 'betting' && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="betAmount">Bet Amount</Label>
                <Input id="betAmount" type="number" value={betAmount} onChange={e => setBetAmount(Math.max(1, Number(e.target.value)))} />
              </div>
              <Button className="w-full" onClick={startGame}>Start Climbing</Button>
            </div>
          )}
          {gameState === 'playing' && (
             <div className="space-y-4 text-center">
                <div>
                    <p className="text-muted-foreground">Current Level</p>
                    <p className="text-2xl font-bold">{currentLevel + 1} / {TOWER_LEVELS}</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Multiplier</p>
                    <p className="text-2xl font-bold text-primary">{currentMultiplier}x</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Winnings</p>
                    <p className="text-2xl font-bold">${potentialWinnings}</p>
                </div>
                <Button className="w-full" onClick={cashOut} disabled={currentLevel === 0}>Cash Out</Button>
            </div>
          )}
          {gameState === 'busted' && (
            <div className="space-y-4 text-center">
                <p className="text-2xl font-bold text-destructive">You Fell!</p>
                <p>You hit a skull and lost your bet of ${betAmount}.</p>
                <Button className="w-full" onClick={resetGame}>Play Again</Button>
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
      </CardContent>
    </Card>
  );
};

export default DragonTowersGame;
