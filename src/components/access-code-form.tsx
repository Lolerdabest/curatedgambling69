'use client';

import { useState } from 'react';
import { verifyCode } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export function AccessCodeForm({ gameId, onAccessGranted }: { gameId: string, onAccessGranted: () => void }) {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const result = await verifyCode(gameId, code);
    
    if (result.success) {
      toast({
        title: 'Access Granted!',
        description: 'Enjoy the game.',
      });
      onAccessGranted();
    } else {
      toast({
        title: 'Verification Failed',
        description: result.message,
        variant: 'destructive',
      });
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="accessCode">Access Code</Label>
        <Input 
          id="accessCode" 
          name="accessCode" 
          placeholder="Enter your code" 
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required 
        />
      </div>
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Verifying...' : 'Unlock Game'}
      </Button>
    </form>
  );
}
