import Header from '@/components/header';
import { GameCard } from '@/components/game-card';
import { gameData } from '@/lib/game-data';
import VerifyCodeForm from '@/components/verify-code-form';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Curated Gambling
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the thrill of our curated selection of games. High stakes, high rewards. Are you ready to play?
          </p>
        </div>
        
        <div className="max-w-md mx-auto mb-12">
          <VerifyCodeForm />
        </div>

        <Separator className="my-12" />

        <div className="text-center mb-12">
           <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Or, Choose a New Game
          </h2>
          <p className="mt-3 text-md text-muted-foreground">Place a new bet to get started.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 md:gap-8">
          {gameData.map((game) => (
            <GameCard key={game.id} {...game} />
          ))}
        </div>
      </main>
      <footer className="text-center py-6 text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Curated Gambling. All rights reserved.</p>
        <p className="mt-1">Please gamble responsibly.</p>
      </footer>
    </div>
  );
}
