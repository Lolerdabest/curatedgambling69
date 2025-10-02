import { gameData } from '@/lib/game-data';
import { notFound } from 'next/navigation';
import Header from '@/components/header';
import GameShell from '@/components/game-shell';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export async function generateStaticParams() {
  return gameData.map((game) => ({
    gameId: game.id,
  }));
}

export default function GamePage({ params }: { params: { gameId: string } }) {
  const { gameId } = params;
  const game = gameData.find((g) => g.id === gameId);

  if (!game) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-background/80 backdrop-blur-sm">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:px-6">
        <div className="mb-8">
            <Button asChild variant="ghost">
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Games
                </Link>
            </Button>
        </div>
        
        <Suspense fallback={<Skeleton className="w-full h-[500px] rounded-lg" />}>
          <GameShell gameId={gameId} />
        </Suspense>

      </main>
    </div>
  );
}
