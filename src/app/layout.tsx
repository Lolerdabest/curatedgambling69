import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { cn } from '@/lib/utils';
import FloatingSymbolsAnimation from '@/components/floating-symbols-animation';

export const metadata: Metadata = {
  title: 'Curated Gambling',
  description: 'The most curated gambling experience.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
       <body className={cn("font-sans antialiased")}>
        <FloatingSymbolsAnimation />
        <main className="relative z-10">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}
