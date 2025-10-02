'use client';

import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Rocket } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const LimboGame = () => {
    const [betAmount, setBetAmount] = useState(10);
    const [gameState, setGameState] = useState<'betting' | 'playing' | 'crashed'>('betting');
    const [multiplier, setMultiplier] = useState(1.00);
    const [crashPoint, setCrashPoint] = useState(1.00);

    const { toast } = useToast();
    const gameLoopRef = useRef<number>();

    const startGame = useCallback(() => {
        setMultiplier(1.00);
        // Generate a crash point using a common formula for provably fair games
        const e = 2**-52;
        const h = Math.random();
        const crash = Math.floor(1 / (1-h)) * e;
        setCrashPoint(Math.max(1.01, crash));
        
        setGameState('playing');
    }, []);

    useEffect(() => {
        if(gameState === 'playing') {
            const startTime = Date.now();
            const animate = () => {
                const elapsedTime = (Date.now() - startTime) / 1000; // in seconds
                const currentMultiplier = Math.pow(1.05, elapsedTime);
                
                if(currentMultiplier >= crashPoint) {
                    setMultiplier(crashPoint);
                    setGameState('crashed');
                } else {
                    setMultiplier(currentMultiplier);
                    gameLoopRef.current = requestAnimationFrame(animate);
                }
            };
            gameLoopRef.current = requestAnimationFrame(animate);
        }

        return () => {
            if(gameLoopRef.current) {
                cancelAnimationFrame(gameLoopRef.current);
            }
        };
    }, [gameState, crashPoint]);

    const cashOut = () => {
        if (gameState !== 'playing') return;
        
        cancelAnimationFrame(gameLoopRef.current!);
        const winnings = (betAmount * multiplier).toFixed(2);
        toast({
            title: `Cashed Out at ${multiplier.toFixed(2)}x!`,
            description: `You won $${winnings}!`,
        });
        setGameState('betting');
    }

    useEffect(() => {
        if(gameState === 'crashed') {
            toast({
                title: `Crashed at ${crashPoint.toFixed(2)}x!`,
                description: 'Better luck next time.',
                variant: 'destructive',
            });
        }
    }, [gameState, crashPoint, toast])
    
    const resetGame = () => {
        setGameState('betting');
        setMultiplier(1.00);
    }
    
    const rocketPosition = useMemo(() => {
      const logMultiplier = Math.log10(multiplier);
      const position = Math.min(logMultiplier * 50, 85);
      return position;
    }, [multiplier]);


    return (
        <Card className="w-full max-w-4xl mx-auto border-primary shadow-lg shadow-primary/10">
            <CardHeader>
                <CardTitle className="text-center text-3xl font-bold">Limbo</CardTitle>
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
                            <p>Bet: ${betAmount.toFixed(2)}</p>
                            <Button className="w-full" size="lg" onClick={cashOut}>Cash Out</Button>
                        </div>
                    )}
                    {gameState === 'crashed' && (
                        <div className="space-y-4 text-center">
                             <Button className="w-full" onClick={resetGame}>Play Again</Button>
                        </div>
                    )}
                </div>
                <div className="md:col-span-2 flex items-center justify-center bg-background rounded-lg p-4 h-80 relative overflow-hidden">
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
                        <p className="text-5xl md:text-7xl font-bold" style={{color: gameState === 'crashed' ? 'hsl(var(--destructive))' : 'hsl(var(--primary))'}}>
                            {multiplier.toFixed(2)}x
                        </p>
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 transition-all duration-100" style={{bottom: `${rocketPosition}%`}}>
                       <Rocket className="w-12 h-12 text-primary -rotate-45" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default LimboGame;
