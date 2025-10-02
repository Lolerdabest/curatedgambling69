import Link from 'next/link';
import type { Game } from '@/lib/game-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function GameCard({ id, name, description, icon: Icon }: Game) {
  return (
    <Link href={`/games/${id}`} className="group">
      <Card className="h-full flex flex-col bg-transparent hover:border-primary/80 border-border/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 backdrop-blur-sm">
        <CardHeader className="flex-grow">
          <div className="flex justify-center mb-4">
             <Icon className="w-16 h-16 text-primary group-hover:scale-110 transition-transform duration-300" />
          </div>
          <CardTitle className="text-center text-xl font-bold">{name}</CardTitle>
          <CardDescription className="text-center mt-2 text-muted-foreground">{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="ghost" className="w-full font-semibold text-primary/80 group-hover:text-primary">
            Play Now <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
