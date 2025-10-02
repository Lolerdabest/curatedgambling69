'use client';

import { useState, useMemo, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Bomb, Gem } from 'lucide-react';

const GRID_SIZE = 25;
const MINE_COUNT = 5;

type Tile = {
  isMine: boolean;
  isRevealed: boolean;
};

const MinesGame = () => {
  const [betAmount, setBetAmount] = useState(10);
  const [gameState, setGameState] = useState<'betting' | 'playing' | 'busted'>('betting');
  const [grid, setGrid] = useState<Tile[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);

  const currentMultiplier = useMemo(() => {
    if (revealedCount === 0) return 1;
    const multiplier = 1 + (revealedCount * 0.15);
    return parseFloat(multiplier.toFixed(2));
  }, [revealedCount]);
  
  const potentialWinnings = useMemo(() => {
    return (betAmount * currentMultiplier).toFixed(2);
  }, [betAmount, currentMultiplier]);


  const startGame = useCallback(() => {
    const newGrid = Array(GRID_SIZE).fill(null).map(() => ({ isMine: false, isRevealed: false }));
    let minesPlaced = 0;
    while (minesPlaced < MINE_COUNT) {
      const index = Math.floor(Math.random() * GRID_SIZE);
      if (!newGrid[index].isMine) {
        newGrid[index].isMine = true;
        minesPlaced++;
      }
    }
    setGrid(newGrid);
    setRevealedCount(0);
    setGameState('playing');
  }, []);

  const handleTileClick = (index: number) => {
    if (gameState !== 'playing' || grid[index].isRevealed) return;

    const newGrid = [...grid];
    newGrid[index].isRevealed = true;

    if (newGrid[index].isMine) {
      setGameState('busted');
      // Reveal all mines
      const finalGrid = newGrid.map(tile => ({ ...tile, isRevealed: tile.isMine ? true : tile.isRevealed }));
      setGrid(finalGrid);
    } else {
      setRevealedCount(prev => prev + 1);
      setGrid(newGrid);
    }
  };
  
  const cashOut = () => {
    // In a real game, this would credit the user's account
    alert(`You won ${potentialWinnings}!`);
    setGameState('betting');
  }

  const resetGame = () => {
    setGameState('betting');
    setRevealedCount(0);
  };

  return (
    <Card className="w-full max-w-4xl mx-auto border-primary shadow-lg shadow-primary/10">
      <CardHeader>
        <CardTitle className="text-center text-3xl font-bold">Mines</CardTitle>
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
              <Button className="w-full" onClick={startGame}>Start Game</Button>
            </div>
          )}
          {gameState === 'playing' && (
             <div className="space-y-4 text-center">
                <div>
                    <p className="text-muted-foreground">Multiplier</p>
                    <p className="text-2xl font-bold text-primary">{currentMultiplier}x</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Potential Winnings</p>
                    <p className="text-2xl font-bold">${potentialWinnings}</p>
                </div>
                <Button className="w-full" onClick={cashOut}>Cash Out</Button>
            </div>
          )}
          {gameState === 'busted' && (
            <div className="space-y-4 text-center">
                <p className="text-2xl font-bold text-destructive">You Busted!</p>
                <p>You hit a mine and lost your bet of ${betAmount}.</p>
                <Button className="w-full" onClick={resetGame}>Play Again</Button>
            </div>
          )}
        </div>
        <div className="md:col-span-2 grid grid-cols-5 gap-2 aspect-square">
          {(gameState === 'betting' ? Array(GRID_SIZE).fill(null) : grid).map((tile, index) => (
            <button
              key={index}
              onClick={() => handleTileClick(index)}
              disabled={gameState !== 'playing' || tile.isRevealed}
              className={cn(
                "w-full h-full rounded-md flex items-center justify-center transition-all duration-300",
                "bg-muted hover:bg-accent",
                tile?.isRevealed && "bg-background",
                gameState === 'busted' && tile?.isMine && "!bg-destructive/50",
                tile?.isRevealed && !tile?.isMine && "!bg-primary/50",
              )}
            >
              {tile?.isRevealed && (
                tile.isMine 
                ? <Bomb className="w-8 h-8 text-destructive-foreground animate-pulse" /> 
                : <Gem className="w-8 h-8 text-primary-foreground" />
              )}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default MinesGame;
