'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { placeBet } from '@/app/actions';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit Bet'}
    </Button>
  );
}

export function BetForm({ gameId }: { gameId: string }) {
  const initialState = { success: false, message: '', errors: {} };
  const [state, dispatch] = useFormState(placeBet, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Bet Placed!',
        description: state.message,
        variant: 'default',
      });
    } else if (state.message && !state.success) {
       const errorMessages = state.errors ? Object.values(state.errors).flat().join('\n') : state.message;
       toast({
        title: 'Error',
        description: errorMessages,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <form action={dispatch} className="space-y-4">
      <input type="hidden" name="gameId" value={gameId} />
      
      <div className="space-y-2">
        <Label htmlFor="minecraftName">Minecraft Name</Label>
        <Input id="minecraftName" name="minecraftName" placeholder="Steve" required />
        {state.errors?.minecraftName && <p className="text-sm text-destructive">{state.errors.minecraftName[0]}</p>}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="discordUsername">Discord Username</Label>
        <Input id="discordUsername" name="discordUsername" placeholder="user#1234" required />
        {state.errors?.discordUsername && <p className="text-sm text-destructive">{state.errors.discordUsername[0]}</p>}
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox id="policyAgreement" name="policyAgreement" />
        <Label htmlFor="policyAgreement" className="text-sm font-normal text-muted-foreground">
          I agree to the terms and policy.
        </Label>
      </div>
       {state.errors?.policyAgreement && <p className="text-sm text-destructive">{state.errors.policyAgreement[0]}</p>}

      <SubmitButton />
    </form>
  );
}
