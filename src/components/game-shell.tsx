'use client';

import { useState, useMemo, useEffect } from 'react';
import { gameData } from '@/lib/game-data';
import { notFound, useSearchParams } from 'next/navigation';
import { verifyCode } from '@/app/actions';

import MinesGame from '@/components/games/mines-game';
import DragonTowersGame from '@/components/games/dragon-towers-game';
import BlackjackGame from '@/components/games/blackjack-game';
import RouletteGame from '@/components/games/roulette-game';
import BetForm from './bet-form';
import VerifyCodeForm from './verify-code-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const GameComponents: { [key: string]: React.FC<any> } = {
  mines: MinesGame,
  'dragon-towers': DragonTowersGame,
  blackjack: BlackjackGame,
  roulette: RouletteGame,
};

type GameState = 'betting' | 'verifying' | 'playing';
type GameResult = { win: boolean; details: string } | null;

export default function GameShell({ gameId }: { gameId: string }) {
  const searchParams = useSearchParams();
  const directAccessCode = searchParams.get('code');
  const { toast } = useToast();

  const [gameState, setGameState] = useState<GameState>('betting');
  const [accessGranted, setAccessGranted] = useState(false);
  const [betAmount, setBetAmount] = useState<number | undefined>(undefined);
  const [gameResult, setGameResult] = useState<GameResult>(null);
  
  const game = useMemo(() => gameData.find((g) => g.id === gameId), [gameId]);
  const GameComponent = useMemo(() => GameComponents[gameId] || null, [gameId]);

  useEffect(() => {
    const verifyDirectAccess = async () => {
      if (directAccessCode) {
        // This is a simplified lookup from the access code format.
        // A real app would have a more secure way to fetch bet details.
        const betAmountFromEnv = process.env[`BET_AMOUNT_FOR_CODE_${directAccessCode}`];
        if (betAmountFromEnv) {
            try {
                setBetAmount(parseInt(betAmountFromEnv));
            } catch {
                setBetAmount(250); // Fallback
            }
        } else {
             // A fallback if the env var isn't found for some reason
            console.warn(`Could not find bet amount for code ${directAccessCode}. Defaulting to 250.`);
            setBetAmount(250);
        }

        const formData = new FormData();
        formData.append('gameId', gameId);
        formData.append('code', directAccessCode);
        const result = await verifyCode(null, formData);
        if (result.success) {
          setAccessGranted(true);
          setGameState('playing');
           toast({
            title: 'Access Granted!',
            description: 'Code verified. Good luck!',
          });
        } else {
            // If verification fails, maybe the code is wrong or expired
            // We can push user back to home or show an error state on this page
             toast({
                title: 'Access Denied',
                description: 'The access code is invalid or has expired. Please place a new bet.',
                variant: 'destructive',
            });
             setGameState('betting'); // Revert to betting form
        }
      }
    };
    if (directAccessCode && !accessGranted) {
        verifyDirectAccess();
    }
  }, [directAccessCode, gameId, toast, accessGranted]);

  if (!game) {
    notFound();
  }

  const handleBetPlaced = (amount: number) => {
    setBetAmount(amount);
    setGameState('verifying');
  };

  const handleVerificationSuccess = () => {
    // We need to have a bet amount set here.
    // It should have been set during `handleBetPlaced`.
    if (typeof betAmount === 'undefined') {
        console.error("Verification successful, but no bet amount is set. This shouldn't happen.");
        // Fallback to prevent game from breaking
        setBetAmount(250);
    }
    setAccessGranted(true);
    setGameState('playing');
  };
  
  const handleGameEnd = async (result: { win: boolean; details: string }) => {
    setGameResult(result);

    if (process.env.NEXT_PUBLIC_DISCORD_WEBHOOK_URL) {
      try {
        await fetch(process.env.NEXT_PUBLIC_DISCORD_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            embeds: [
              {
                title: 'Game Result',
                color: result.win ? 0x00ff00 : 0xff0000,
                fields: [
                    { name: 'Game', value: game.name, inline: true },
                    { name: 'Result', value: result.win ? 'Win' : 'Loss', inline: true },
                    { name: 'Details', value: result.details, inline: false },
                ],
                timestamp: new Date().toISOString(),
              },
            ],
          }),
        });
      } catch (error) {
        console.error('Failed to send game result to Discord:', error);
      }
    }
  };

  const closeResultDialog = () => {
    setGameResult(null);
    window.location.href = '/';
  }


  const renderContent = () => {
    // If access is granted, always show the game
    if (accessGranted && GameComponent && typeof betAmount !== 'undefined') {
      return <GameComponent onGameEnd={handleGameEnd} betAmount={betAmount} />;
    }

    // If there's a direct access code but we are still verifying, show a loader
    if(directAccessCode && !accessGranted){
        return <p className="text-center">Verifying access code...</p>
    }

    // Otherwise, follow the betting/verifying flow
    switch (gameState) {
      case 'betting':
        return <BetForm gameId={gameId} onBetPlaced={handleBetPlaced} />;
      case 'verifying':
        return <VerifyCodeForm gameId={gameId} onVerificationSuccess={handleVerificationSuccess} />;
      default:
         // Fallback if state is inconsistent, show betting form
        return <BetForm gameId={gameId} onBetPlaced={handleBetPlaced} />;
    }
  }

  return (
    <>
      <Card className="w-full max-w-7xl mx-auto border-primary/20 shadow-lg">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-4 mb-2">
              <game.icon className="w-10 h-10 text-primary" />
              <CardTitle className="text-4xl font-bold">{game.name}</CardTitle>
          </div>
          <CardDescription>{game.description}</CardDescription>
        </CardHeader>
        <CardContent>
          {renderContent()}
        </CardContent>
      </Card>
      
      <AlertDialog open={!!gameResult}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl text-center">
              {gameResult?.win ? 'Congratulations!' : 'Game Over'}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-lg">
              {gameResult?.win 
                ? 'Payout will be done soon by an admin.' 
                : 'Better luck next time!'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={closeResultDialog} className="w-full">
              Back to Home
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
