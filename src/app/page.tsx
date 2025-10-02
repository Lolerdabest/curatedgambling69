import Header from '@/components/header';
import { GameCard } from '@/components/game-card';
import { gameData } from '@/lib/game-data';
import VerifyCodeForm from '@/components/verify-code-form';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background/80 backdrop-blur-sm">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div id="play" className="max-w-md mx-auto mb-16 p-6 bg-card/30 rounded-xl border border-border/30 backdrop-blur-lg">
          <VerifyCodeForm />
        </div>

        <div className="relative text-center mb-16">
           <Separator className="my-12" />
           <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 bg-background text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Or, Choose a New Game
          </h2>
          <p className="mt-14 text-md text-muted-foreground">Place a new bet to get started.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {gameData.map((game) => (
            <GameCard key={game.id} {...game} />
          ))}
        </div>
      </main>
      <footer className="text-center py-8 text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Curated Gambling. All rights reserved.</p>
        <p className="mt-1">Please gamble responsibly.</p>
      </footer>
    </div>
  );
}
