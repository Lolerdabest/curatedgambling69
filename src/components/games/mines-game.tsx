'use client';

import { useState, useMemo, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Bomb, Gem } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const GRID_SIZE = 25;

type Tile = {
  isMine: boolean;
  isRevealed: boolean;
};

const MinesGame = () => {
  const [betAmount, setBetAmount] = useState(10);
  const [mineCount, setMineCount] = useState(5);
  const [gameState, setGameState] = useState<'betting' | 'playing' | 'busted'>('betting');
  const [grid, setGrid] = useState<Tile[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);

  const currentMultiplier = useMemo(() => {
    if (revealedCount === 0) return 1;
    // A more rewarding multiplier logic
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

  const handleTileClick = (index: number) => {
    if (gameState !== 'playing' || grid[index].isRevealed) return;

    const newGrid = [...grid];
    newGrid[index].isRevealed = true;

    if (newGrid[index].isMine) {
      setGameState('busted');
      const finalGrid = newGrid.map(tile => ({ ...tile, isRevealed: tile.isMine ? true : tile.isRevealed }));
      setGrid(finalGrid);
    } else {
      setRevealedCount(prev => prev + 1);
      setGrid(newGrid);
    }
  };
  
  const cashOut = () => {
    alert(`You cashed out and won ${potentialWinnings}!`);
    setGameState('betting');
  }

  const resetGame = () => {
    setGameState('betting');
    setRevealedCount(0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
       <Card className="lg:col-span-1 bg-card border">
        <CardContent className="p-6">
          <h3 className="text-xl font-bold mb-4">Mines</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="betAmount">Bet Amount</Label>
              <Input id="betAmount" type="number" value={betAmount} onChange={e => setBetAmount(Math.max(1, Number(e.target.value)))} disabled={gameState === 'playing'} />
            </div>
            <div>
                <Label htmlFor="mineCount">Mines</Label>
                 <Select
                    value={mineCount.toString()}
                    onValueChange={(value) => setMineCount(Number(value))}
                    disabled={gameState === 'playing'}
                >
                    <SelectTrigger id="mineCount">
                        <SelectValue placeholder="Number of mines" />
                    </SelectTrigger>
                    <SelectContent>
                        {[...Array(24).keys()].map(i => (
                            <SelectItem key={i+1} value={(i+1).toString()}>{i+1}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            
            {gameState === 'betting' && <Button className="w-full" size="lg" onClick={startGame}>Bet</Button>}
            {gameState === 'playing' && <Button className="w-full" size="lg" onClick={cashOut} disabled={revealedCount === 0}>Cash Out</Button>}
            {gameState === 'busted' && <Button className="w-full" size="lg" onClick={resetGame}>Play Again</Button>}

             {gameState === 'playing' && (
             <div className="space-y-2 text-center pt-4">
                <div>
                    <p className="text-muted-foreground">Multiplier</p>
                    <p className="text-2xl font-bold text-primary">{currentMultiplier}x</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Potential Winnings</p>
                    <p className="text-2xl font-bold">${potentialWinnings}</p>
                </div>
            </div>
          )}
           {gameState === 'busted' && (
            <div className="space-y-2 text-center pt-4">
                <p className="text-2xl font-bold text-destructive">You Busted!</p>
                <p>You hit a mine and lost your bet of ${betAmount}.</p>
            </div>
          )}
          </div>
        </CardContent>
      </Card>
      <div className="lg:col-span-2">
         <Card className="aspect-square w-full max-w-2xl mx-auto bg-card border">
            <CardContent className="p-4 grid grid-cols-5 gap-2">
                {(gameState === 'betting' ? Array(GRID_SIZE).fill({isRevealed: false, isMine: false}) : grid).map((tile, index) => (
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
