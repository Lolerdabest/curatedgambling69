'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const numbers = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
];
const numberColors: { [key: number]: 'red' | 'black' | 'green' } = {
  0: 'green', 1: 'red', 2: 'black', 3: 'red', 4: 'black', 5: 'red', 6: 'black', 7: 'red', 8: 'black', 9: 'red', 10: 'black',
  11: 'black', 12: 'red', 13: 'black', 14: 'red', 15: 'black', 16: 'red', 17: 'black', 18: 'red', 19: 'red', 20: 'black',
  21: 'red', 22: 'black', 23: 'red', 24: 'black', 25: 'red', 26: 'black', 27: 'red', 28: 'black', 29: 'black', 30: 'red',
  31: 'black', 32: 'red', 33: 'black', 34: 'red', 35: 'black', 36: 'red'
};

type BetType = 'number' | 'color' | 'parity';
type Bet = { type: BetType; value: number | 'red' | 'black' | 'even' | 'odd'; amount: number };

const RouletteGame = ({ onGameEnd }: { onGameEnd: (result: { win: boolean, details: string }) => void }) => {
    const [chipValue, setChipValue] = useState(10);
    const [bets, setBets] = useState<Bet[]>([]);
    const [gameState, setGameState] = useState<'betting' | 'spinning' | 'result'>('betting');
    const [winningNumber, setWinningNumber] = useState<number | null>(null);
    const [rotation, setRotation] = useState(0);
    const { toast } = useToast();

    const totalBet = useMemo(() => bets.reduce((sum, b) => sum + b.amount, 0), [bets]);

    const placeBet = (type: BetType, value: Bet['value']) => {
        if(gameState !== 'betting' || chipValue <= 0) return;
        
        const existingBetIndex = bets.findIndex(b => b.type === type && b.value === value);
        if(existingBetIndex > -1) {
            const newBets = [...bets];
            newBets[existingBetIndex].amount += chipValue;
            setBets(newBets);
        } else {
            setBets(prev => [...prev, { type, value, amount: chipValue }]);
        }
    };

    const spin = () => {
        if (bets.length === 0) {
            toast({ title: 'Place a bet first!', variant: 'destructive' });
            return;
        }
        setGameState('spinning');
        const randomIndex = Math.floor(Math.random() * numbers.length);
        const winningNum = numbers[randomIndex];
        setWinningNumber(winningNum);

        const baseSpins = 360 * 5;
        const segmentAngle = 360 / numbers.length;
        const winningAngle = randomIndex * segmentAngle;
        const randomOffset = Math.random() * segmentAngle;
        
        setRotation(baseSpins + winningAngle + randomOffset);

        setTimeout(() => {
            setGameState('result');
        }, 6000); // Corresponds to animation duration
    };

    useEffect(() => {
        if (gameState === 'result' && winningNumber !== null) {
            let winnings = 0;
            bets.forEach(bet => {
                if (bet.type === 'number' && bet.value === winningNumber) winnings += bet.amount * 36;
                if (bet.type === 'color' && numberColors[winningNumber] === bet.value) winnings += bet.amount * 2;
                if (bet.type === 'parity') {
                    if (bet.value === 'even' && winningNumber !== 0 && winningNumber % 2 === 0) winnings += bet.amount * 2;
                    if (bet.value === 'odd' && winningNumber % 2 !== 0) winnings += bet.amount * 2;
                }
            });
            const net = winnings - totalBet;
            const win = net > 0;
            const resultMessage = `The number is ${winningNumber}, ${numberColors[winningNumber]}!`;
            const details = `${resultMessage} You ${win ? `won $${net.toFixed(2)}` : `lost $${totalBet.toFixed(2)}`}.`;
            toast({
                title: resultMessage,
                description: win ? `You won $${net.toFixed(2)}!` : (net === 0 ? 'You broke even.' : `You lost $${Math.abs(net).toFixed(2)}.`),
                variant: win ? 'default' : 'destructive',
            });
            setTimeout(() => onGameEnd({ win, details }), 3000);
        }
    }, [gameState, winningNumber, bets, totalBet, toast, onGameEnd]);
    
    return (
        <div className="w-full max-w-6xl mx-auto space-y-8">
            <div className="flex justify-center items-center p-4">
                <div className="relative w-64 h-64 md:w-80 md:h-80">
                     <div
                        className="absolute inset-0 rounded-full border-[10px] border-yellow-800 bg-green-800 transition-transform duration-[5000ms] ease-out"
                        style={{ transform: `rotate(${rotation}deg)` }}
                     >
                        {numbers.map((num, i) => (
                            <div key={num} className="absolute w-full h-full text-center" style={{transform: `rotate(${i * (360/numbers.length)}deg)`}}>
                                <span className={cn(
                                    "absolute top-1 left-1/2 -translate-x-1/2 font-bold text-white",
                                    numberColors[num] === 'red' && 'text-red-500',
                                    numberColors[num] === 'black' && 'text-gray-300',
                                    numberColors[num] === 'green' && 'text-green-500'
                                )}>{num}</span>
                            </div>
                        ))}
                     </div>
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white"></div>
                     <div className="absolute w-8 h-8 rounded-full bg-white top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                </div>
            </div>

            <div className="bg-card-foreground/5 p-4 rounded-lg">
                <h3 className="text-xl font-bold mb-4 text-center">Place Your Bets</h3>
                <div className="flex flex-wrap justify-center items-center gap-4 mb-4">
                    <Label htmlFor="chipValue">Chip Value:</Label>
                    <Input id="chipValue" type="number" value={chipValue} onChange={e => setChipValue(Number(e.target.value))} className="w-24" disabled={gameState !== 'betting'} />
                    <Button onClick={() => placeBet('color', 'red')} disabled={gameState !== 'betting'} variant="destructive">Red</Button>
                    <Button onClick={() => placeBet('color', 'black')} disabled={gameState !== 'betting'} className="bg-black text-white hover:bg-gray-800">Black</Button>
                    <Button onClick={() => placeBet('parity', 'even')} disabled={gameState !== 'betting'}>Even</Button>
                    <Button onClick={() => placeBet('parity', 'odd')} disabled={gameState !== 'betting'}>Odd</Button>
                </div>
                 <div className="grid grid-cols-12 gap-1 max-w-2xl mx-auto">
                    {Array.from({length: 36}, (_, i) => i + 1).map(num => (
                        <button key={num} onClick={() => placeBet('number', num)} disabled={gameState !== 'betting'} className={cn("p-2 border rounded relative", numberColors[num] === 'red' ? 'bg-red-900/50' : 'bg-black/50', 'hover:bg-primary/50')}>
                            {num}
                             {bets.find(b => b.value === num) && <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full px-1.5">{bets.find(b => b.value === num)!.amount}</span>}
                        </button>
                    ))}
                </div>

                <div className="mt-4 text-center space-y-2">
                    <p>Total Bet: ${totalBet.toFixed(2)}</p>
                    {gameState === 'betting' && <Button onClick={spin} size="lg">Spin the Wheel</Button>}
                    {gameState === 'spinning' && <Button disabled size="lg">Spinning...</Button>}
                    {gameState === 'result' && <p className="text-lg">Game Over. Returning to bet screen...</p>}
                    <Button variant="outline" onClick={() => setBets([])} disabled={gameState !== 'betting' || bets.length === 0}>Clear Bets</Button>
                </div>
            </div>
        </div>
    );
};

export default RouletteGame;
