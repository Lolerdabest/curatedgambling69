import Link from 'next/link';
import { LogoIcon } from '@/components/icons';

const Header = () => {
  return (
    <header className="py-6 px-4 md:px-6 bg-card border-b border-border">
      <div className="container mx-auto flex items-center justify-center">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <LogoIcon className="h-10 w-10 text-primary transition-transform duration-300 group-hover:scale-110" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tighter
            bg-gradient-to-r from-primary via-yellow-300 to-primary bg-[length:200%_auto] 
            animate-background-pan bg-clip-text text-transparent
          ">
            Curated Gambling
          </h1>
        </Link>
      </div>
    </header>
  );
};

export default Header;
