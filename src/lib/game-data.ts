import { Bomb, Spade, Rocket } from 'lucide-react';
import { DragonTowerIcon, RouletteWheelIcon } from '@/components/icons';
import type { LucideIcon } from 'lucide-react';

export interface Game {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon | React.FC<React.SVGProps<SVGSVGElement>>;
}

export const gameData: Game[] = [
  {
    id: 'mines',
    name: 'Mines',
    description: 'Uncover gems, avoid the mines. How far can you go?',
    icon: Bomb,
  },
  {
    id: 'dragon-towers',
    name: 'Dragon Towers',
    description: 'Climb the tower, but beware the dragon\'s fire.',
    icon: DragonTowerIcon,
  },
  {
    id: 'blackjack',
    name: 'Blackjack',
    description: 'Classic 21. Beat the dealer without busting.',
    icon: Spade,
  },
  {
    id: 'roulette',
    name: 'Roulette',
    description: 'Place your bets and watch the wheel spin.',
    icon: RouletteWheelIcon,
  },
  {
    id: 'limbo',
    name: 'Limbo',
    description: 'Cash out before the rocket explodes. To the moon!',
    icon: Rocket,
  },
];
