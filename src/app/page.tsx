import Header from '@/components/header';
import VerifyCodeForm from '@/components/verify-code-form';
import { Separator } from '@/components/ui/separator';
import { gameData } from '@/lib/game-data';
import { GameCard } from '@/components/game-card';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="hero text-center pt-20 pb-12">
            <h1 className="title text-5xl md:text-6xl">🎰 Casino Royale 🎲</h1>
            <p className="subtitle text-xl md:text-2xl mt-4">Spin, Win, and Feel the Neon Vibes!</p>
            <Link href="#play" className="btn inline-block mt-8">
              Play Now
            </Link>
        </div>
        
        <div id="play" className="max-w-md mx-auto my-16 p-6 bg-card/50 rounded-xl border border-border/30 backdrop-blur-lg">
          <VerifyCodeForm />
        </div>

        <Separator className="my-12" />

        <div className="text-center mb-12">
           <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Choose a Game
          </h2>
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