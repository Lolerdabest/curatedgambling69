import { gameData } from '@/lib/game-data';
import { notFound } from 'next/navigation';
import Header from '@/components/header';
import GameShell from '@/components/game-shell';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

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

  const { name, description, icon: Icon } = game;

  return (
    <div className="flex flex-col min-h-screen bg-background">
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
        <div className="flex flex-col items-center text-center mb-8">
          <Icon className="w-16 h-16 text-primary mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {name}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            {description}
          </p>
        </div>
        
        <GameShell gameId={gameId} />

      </main>
    </div>
  );
}
