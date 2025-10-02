'use client';

import { useState, useMemo, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Bomb, Gem } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const GRID_SIZE = 25;

type Tile = {
  isMine: boolean;
  isRevealed: boolean;
};

const MinesGame = ({ onGameEnd, betAmount, mineCount = 5 }: { onGameEnd: (result: { win: boolean, details: string }) => void, betAmount: number, mineCount?: number }) => {
  const [gameState, setGameState] = useState<'playing' | 'busted'>('playing');
  const [grid, setGrid] = useState<Tile[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const { toast } = useToast();

  const currentMultiplier = useMemo(() => {
    if (revealedCount === 0) return 1;
    const base = 1 + (revealedCount * 0.1);
    const mineFactor = 1 + (mineCount / GRID_SIZE) * revealedCount;
    return parseFloat((base * mineFactor).toFixed(2));
  }, [revealedCount, mineCount]);
  
  const potentialWinnings = useMemo(() => {
    return (betAmount * currentMultiplier).toFixed(2);
  }, [betAmount, currentMultiplier]);

  const startGame = useCallback(() => {
    const newGrid = Array(GRID_SIZE).fill(null).map(() => ({ isMine: false, isRevealed: false }));
    let minesPlaced = 0;
    while (minesPlaced < mineCount) {
      const index = Math.floor(Math.random() * GRID_SIZE);
      if (!newGrid[index].isMine) {
        newGrid[index].isMine = true;
        minesPlaced++;
      }
    }
    setGrid(newGrid);
    setRevealedCount(0);
    setGameState('playing');
  }, [mineCount]);

  useState(startGame);

  const handleTileClick = (index: number) => {
    if (gameState !== 'playing' || grid[index].isRevealed) return;

    const newGrid = [...grid];
    newGrid[index].isRevealed = true;

    if (newGrid[index].isMine) {
      setGameState('busted');
      const finalGrid = newGrid.map(tile => ({ ...tile, isRevealed: tile.isMine ? true : tile.isRevealed }));
      setGrid(finalGrid);
      const details = `Busted after revealing ${revealedCount} gems. Bet of $${betAmount} lost.`;
      toast({
        title: 'BOOM! You hit a mine.',
        description: `You lost your bet of $${betAmount}.`,
        variant: 'destructive',
      });
      setTimeout(() => onGameEnd({ win: false, details }), 2000);
    } else {
      const newRevealedCount = revealedCount + 1;
      setRevealedCount(newRevealedCount);
      setGrid(newGrid);
      if (newRevealedCount === GRID_SIZE - mineCount) {
        setGameState('busted'); // Game over
        const details = `Cleared all ${GRID_SIZE-mineCount} gems! Won $${potentialWinnings}.`;
        toast({
            title: 'You win!',
            description: `You cleared the board and won $${potentialWinnings}!`,
        });
        setTimeout(() => onGameEnd({ win: true, details }), 2000);
      }
    }
  };
  
  const cashOut = () => {
    if (revealedCount === 0 || gameState !== 'playing') return;
    setGameState('busted'); // Disable further actions
    const details = `Cashed out with ${revealedCount} gems for a ${currentMultiplier}x multiplier. Won $${potentialWinnings}.`;
    toast({
        title: 'Cashed Out!',
        description: `You won $${potentialWinnings}!`,
    });
    setTimeout(() => onGameEnd({ win: true, details }), 2000);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-1 bg-card border">
        <CardContent className="p-6">
          <h3 className="text-xl font-bold mb-4">Game Stats</h3>
          <div className="space-y-4">
             {gameState === 'playing' ? (
             <div className="space-y-4 text-center pt-4">
                 <div>
                    <p className="text-muted-foreground">Bet Amount</p>
                    <p className="text-lg font-bold">${betAmount.toFixed(2)}</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Gems Found</p>
                    <p className="text-2xl font-bold">{revealedCount}</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Multiplier</p>
                    <p className="text-2xl font-bold text-primary">{currentMultiplier}x</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Potential Winnings</p>
                    <p className="text-2xl font-bold">${potentialWinnings}</p>
                </div>
                 <Button className="w-full" size="lg" onClick={cashOut} disabled={revealedCount === 0}>Cash Out</Button>
            </div>
          ) : (
            <div className="space-y-2 text-center pt-4">
                <p className="text-2xl font-bold text-destructive">Game Over!</p>
                <p>Returning to betting screen...</p>
            </div>
          )}
          </div>
        </CardContent>
      </Card>
      <div className="lg:col-span-2">
         <Card className="aspect-square w-full max-w-2xl mx-auto bg-card border">
            <CardContent className="p-4 grid grid-cols-5 gap-2">
                {grid.map((tile, index) => (
                    <button
                    key={index}
                    onClick={() => handleTileClick(index)}
                    disabled={gameState !== 'playing' || tile.isRevealed}
                    className={cn(
                        "w-full aspect-square rounded-md flex items-center justify-center transition-all duration-300",
                        "bg-muted hover:bg-accent",
                         gameState === 'playing' && !tile.isRevealed && "cursor-pointer",
                        tile.isRevealed && !tile.isMine && "bg-primary/20",
                        gameState === 'busted' && tile.isMine && "bg-destructive/50",
                    )}
                    >
                    {tile.isRevealed && (
                        tile.isMine 
                        ? <Bomb className="w-8 h-8 text-destructive-foreground animate-pulse" /> 
                        : <Gem className="w-8 h-8 text-primary" />
                    )}
                    </button>
                ))}
            </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MinesGame;
