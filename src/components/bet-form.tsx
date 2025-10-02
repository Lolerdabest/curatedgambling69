'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { placeBet } from '@/app/actions';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

const initialState = {
  success: false,
  message: '',
  errors: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? 'Placing Bet...' : 'Place Bet'}
    </Button>
  );
}

export default function BetForm({ gameId, onBetPlaced }: { gameId: string; onBetPlaced: (betAmount: number) => void }) {
  const [state, formAction] = useFormState(placeBet, initialState);
  const [betAmount, setBetAmount] = useState(250);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Bet Placed!',
        description: state.message,
      });
      onBetPlaced(betAmount);
    } else if (state.message && !state.success) {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, onBetPlaced, toast, betAmount]);

  return (
    <form action={formAction} className="space-y-6 max-w-md mx-auto">
      <input type="hidden" name="gameId" value={gameId} />
      
      <div className="space-y-2">
        <Label htmlFor="minecraftName">Minecraft Name</Label>
        <Input id="minecraftName" name="minecraftName" placeholder="e.g. Steve" required />
        {state.errors?.minecraftName && <p className="text-sm text-destructive">{state.errors.minecraftName[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="discordUsername">Discord Username</Label>
        <Input id="discordUsername" name="discordUsername" placeholder="e.g. @notch" required />
         {state.errors?.discordUsername && <p className="text-sm text-destructive">{state.errors.discordUsername[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="betAmount">Bet Amount</Label>
        <Input 
          id="betAmount" 
          name="betAmount" 
          type="number" 
          min="250" 
          value={betAmount} 
          onChange={(e) => setBetAmount(Number(e.target.value))} 
          required 
        />
         {state.errors?.betAmount && <p className="text-sm text-destructive">{state.errors.betAmount[0]}</p>}
      </div>
      
      <Alert>
        <Terminal className="h-4 w-4" />
        <AlertTitle>In-Game Command</AlertTitle>
        <AlertDescription className="font-mono bg-muted p-2 rounded-md">
          /pay Lolerdabest69 {betAmount}
        </AlertDescription>
      </Alert>
      
      <SubmitButton />
    </form>
  );
}
