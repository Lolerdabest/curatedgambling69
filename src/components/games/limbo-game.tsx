'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Rocket } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const LimboGame = ({ onGameEnd, betAmount }: { onGameEnd: (result: { win: boolean, details: string }) => void, betAmount: number }) => {
    const [gameState, setGameState] = useState<'playing' | 'crashed' | 'cashed-out'>('playing');
    const [multiplier, setMultiplier] = useState(1.00);
    const [crashPoint, setCrashPoint] = useState(1.00);

    const { toast } = useToast();
    const gameLoopRef = useRef<number>();

    const startGame = useCallback(() => {
        setMultiplier(1.00);
        setGameState('playing');
        // Generate a crash point using a common formula for provably fair games
        const e = 2**-52;
        const h = Math.random();
        const crash = Math.floor(1 / (1-h)) * e;
        setCrashPoint(Math.max(1.01, crash));
    }, []);

    useEffect(() => {
      startGame();
    }, [startGame]);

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
        setGameState('cashed-out');
        const winnings = (betAmount * multiplier).toFixed(2);
        const details = `Cashed out at ${multiplier.toFixed(2)}x for a win of $${winnings}.`;
        toast({
            title: `Cashed Out at ${multiplier.toFixed(2)}x!`,
            description: `You won $${winnings}!`,
        });
        setTimeout(() => onGameEnd({ win: true, details }), 2000);
    }

    useEffect(() => {
        if(gameState === 'crashed') {
            const details = `Crashed at ${crashPoint.toFixed(2)}x. Bet of $${betAmount} lost.`;
            toast({
                title: `Crashed at ${crashPoint.toFixed(2)}x!`,
                description: 'Better luck next time.',
                variant: 'destructive',
            });
            setTimeout(() => onGameEnd({ win: false, details }), 2000);
        }
    }, [gameState, crashPoint, toast, onGameEnd, betAmount]);
    
    const rocketPosition = Math.min(Math.log10(multiplier) * 50, 85);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1 bg-card-foreground/5 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4 text-center">Controls</h3>
                 <div className="space-y-4 text-center">
                    <p>Bet: ${betAmount.toFixed(2)}</p>
                    <Button 
                        className="w-full" 
                        size="lg" 
                        onClick={cashOut}
                        disabled={gameState !== 'playing'}
                    >
                        {gameState === 'playing' ? `Cash Out $${(betAmount * multiplier).toFixed(2)}` : 'Game Over'}
                    </Button>
                </div>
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
        </div>
    );
};

export default LimboGame;
