'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

type Suit = '♠' | '♥' | '♦' | '♣';
type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';
type CardInfo = { suit: Suit; rank: Rank };
type Hand = CardInfo[];

const ranks: Rank[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const suits: Suit[] = ['♠', '♥', '♦', '♣'];

const createDeck = () => {
  const deck: CardInfo[] = [];
  for (const suit of suits) {
    for (const rank of ranks) {
      deck.push({ suit, rank });
    }
  }
  return deck;
};

const shuffleDeck = (deck: CardInfo[]) => {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
};

const getCardValue = (card: CardInfo, currentScore: number) => {
  if (['J', 'Q', 'K'].includes(card.rank)) return 10;
  if (card.rank === 'A') return currentScore + 11 > 21 ? 1 : 11;
  return parseInt(card.rank);
};

const getHandScore = (hand: Hand) => {
  let score = 0;
  let aceCount = 0;
  hand.forEach(card => {
    if (card.rank === 'A') aceCount++;
    score += getCardValue(card, score);
  });
  while(score > 21 && aceCount > 0) {
    score -= 10;
    aceCount--;
  }
  return score;
};

const PlayingCard = ({ card, hidden }: { card: CardInfo | null, hidden?: boolean }) => (
    <div className={cn(
        "w-20 h-28 md:w-24 md:h-36 rounded-lg p-2 flex flex-col justify-between shadow-lg transition-transform duration-300",
        hidden ? "bg-red-700" : "bg-white",
        card?.suit === '♥' || card?.suit === '♦' ? "text-red-600" : "text-black"
    )}>
        {hidden || !card ? null : (
            <>
                <div className="text-left">
                    <div className="font-bold text-xl">{card.rank}</div>
                    <div>{card.suit}</div>
                </div>
                <div className="text-right transform rotate-180">
                    <div className="font-bold text-xl">{card.rank}</div>
                    <div>{card.suit}</div>
                </div>
            </>
        )}
    </div>
);


const BlackjackGame = ({ onGameEnd }: { onGameEnd: (result: { win: boolean, details: string }) => void }) => {
    const [gameState, setGameState] = useState<'playing' | 'dealer-turn' | 'end'>('playing');
    const [deck, setDeck] = useState<CardInfo[]>([]);
    const [playerHand, setPlayerHand] = useState<Hand>([]);
    const [dealerHand, setDealerHand] = useState<Hand>([]);
    const [message, setMessage] = useState('');

    const playerScore = useMemo(() => getHandScore(playerHand), [playerHand]);
    const dealerScore = useMemo(() => getHandScore(dealerHand), [dealerHand]);
    
    const deal = useCallback(() => {
        const newDeck = shuffleDeck(createDeck());
        const newPlayerHand = [newDeck.pop()!, newDeck.pop()!];
        const newDealerHand = [newDeck.pop()!, newDeck.pop()!];
        setDeck(newDeck);
        setPlayerHand(newPlayerHand);
        setDealerHand(newDealerHand);
        setGameState('playing');
        setMessage('');

        if (getHandScore(newPlayerHand) === 21) {
            setGameState('dealer-turn'); // Go straight to dealer's turn to check for push
        }
    }, []);

    useEffect(() => {
      deal();
    }, [deal]);

    const hit = () => {
        if(gameState !== 'playing' || !deck.length) return;
        const newHand = [...playerHand, deck.pop()!];
        setPlayerHand(newHand);
        if (getHandScore(newHand) > 21) {
            setGameState('end');
            setMessage('Bust! You lose.');
            onGameEnd({ win: false, details: `Player busts with ${getHandScore(newHand)}.` });
        }
    };

    const stand = () => {
        if(gameState !== 'playing') return;
        setGameState('dealer-turn');
    };
    
    useEffect(() => {
        if(gameState === 'dealer-turn') {
            let currentDealerHand = [...dealerHand];
            let currentDeck = [...deck];
            let score = getHandScore(currentDealerHand);

            // if player has blackjack, dealer only draws if they also have blackjack possibility
            const playerHasBlackjack = getHandScore(playerHand) === 21 && playerHand.length === 2;
            if(!playerHasBlackjack) {
                while(score < 17) {
                    const newCard = currentDeck.pop()!;
                    currentDealerHand.push(newCard);
                    score = getHandScore(currentDealerHand);
                }
            }

            setDealerHand(currentDealerHand);
            setDeck(currentDeck);

            const finalPlayerScore = getHandScore(playerHand);
            const finalDealerScore = getHandScore(currentDealerHand);
            
            let win = false;
            let resultMessage = '';
            let details = '';

            if(finalPlayerScore > 21) { // Should be caught by hit(), but as a safeguard
                win = false;
                resultMessage = 'Bust! You lose.';
                details = `Player busts with ${finalPlayerScore}.`;
            } else if (finalDealerScore > 21 || finalPlayerScore > finalDealerScore) {
                win = true;
                resultMessage = playerHasBlackjack ? 'Blackjack! You win!' : 'You win!';
                details = `Player wins with ${finalPlayerScore} vs Dealer's ${finalDealerScore}.`;
            } else if (finalPlayerScore < finalDealerScore) {
                win = false;
                resultMessage = 'Dealer wins!';
                details = `Dealer wins with ${finalDealerScore} vs Player's ${finalPlayerScore}.`;
            } else {
                win = false; // Push is not a win
                resultMessage = 'Push!';
                details = `Push with both hands at ${finalPlayerScore}.`;
            }
            setMessage(resultMessage);
            setGameState('end');
            setTimeout(() => onGameEnd({ win, details }), 2000);
        }
    }, [gameState, dealerHand, deck, playerHand, onGameEnd]);

    return (
        <div className="w-full max-w-5xl mx-auto bg-green-800/50 text-white p-4 rounded-lg">
            <div className="min-h-[450px] flex flex-col justify-between">
                {/* Dealer's Hand */}
                <div>
                    <h3 className="text-center mb-2 font-bold">Dealer's Hand ({gameState !== 'playing' ? dealerScore : '?'})</h3>
                    <div className="flex justify-center items-center gap-2 h-40">
                        {dealerHand.map((card, i) => <PlayingCard key={i} card={card} hidden={gameState === 'playing' && i === 1} />)}
                    </div>
                </div>
                
                {/* Message Area */}
                <div className="text-center h-10 my-4">
                    <p className="text-2xl font-bold text-primary">{message}</p>
                </div>

                {/* Player's Hand */}
                <div>
                    <h3 className="text-center mb-2 font-bold">Your Hand ({playerScore})</h3>
                    <div className="flex justify-center items-center gap-2 h-40">
                         {playerHand.map((card, i) => <PlayingCard key={i} card={card} />)}
                    </div>
                </div>
            </div>
            
            <div className="mt-8 pt-4 border-t border-primary/20 flex items-center justify-center gap-4">
                {gameState === 'playing' && (
                    <>
                    <Button onClick={hit} size="lg">Hit</Button>
                    <Button onClick={stand} size="lg">Stand</Button>
                    </>
                )}
                {gameState === 'end' && (
                    <p className='text-lg'>Game Over. Returning to bet screen...</p>
                )}
            </div>
        </div>
    );
};

export default BlackjackGame;
