'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { verifyCode } from '@/app/actions';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const initialState = {
  success: false,
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? 'Verifying...' : 'Verify & Play'}
    </Button>
  );
}

export default function VerifyCodeForm({ gameId, onVerificationSuccess }: { gameId: string; onVerificationSuccess: () => void }) {
  const [state, formAction] = useFormState(verifyCode, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Success!',
        description: 'Code verified. Good luck!',
      });
      onVerificationSuccess();
    } else if (state.message && !state.success) {
      toast({
        title: 'Verification Failed',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, onVerificationSuccess, toast]);

  return (
    <div className="max-w-md mx-auto space-y-6">
        <Alert>
            <AlertTitle>Check Your Discord!</AlertTitle>
            <AlertDescription>
                An admin will send you an access code on Discord once your in-game payment is confirmed. Enter it below to start playing.
            </AlertDescription>
        </Alert>
        <form action={formAction} className="space-y-4">
            <input type="hidden" name="gameId" value={gameId} />
            
            <div className="space-y-2">
                <Label htmlFor="code">Access Code</Label>
                <Input 
                    id="code" 
                    name="code" 
                    placeholder="Enter code from Discord" 
                    required 
                    className="text-center text-lg tracking-widest"
                />
            </div>
            
            <SubmitButton />
        </form>
    </div>
  );
}
