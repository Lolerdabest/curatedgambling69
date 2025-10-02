
'use client';

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

// NeonCasinoHero.jsx
// Single-file React component (Tailwind + Framer Motion) for a casino-themed animated hero.
// Usage: import NeonCasinoHero from './NeonCasinoHero.jsx' and render inside your app.
// Requirements (install in your project):
//   npm install framer-motion lucide-react
// Tailwind CSS must be configured in the project. This component uses Tailwind utility classes.

// Notes:
// - Everything is implemented with SVGs + CSS + framer-motion so there are no external image dependencies.
// - Feel free to copy parts (slot machine, chips, neon sign) into other pages.

export default function NeonCasinoHero() {
  return (
    <section className="relative w-full min-h-[520px] bg-gradient-to-b from-gray-900 via-zinc-900 to-black overflow-hidden text-white">
      {/* Decorative blurred glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-8 w-[420px] h-[420px] rounded-full bg-purple-600 opacity-10 filter blur-3xl animate-pulse" />
        <div className="absolute -right-32 bottom-16 w-[520px] h-[520px] rounded-full bg-amber-500 opacity-8 filter blur-3xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-10">

          {/* Left column: Text & CTA */}
          <div className="w-full lg:w-6/12 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="inline-flex items-center gap-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
                <NeonSign text="CASINO" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-pink-400 drop-shadow-lg">
                  Royale
                </span>
              </h1>

              <p className="mt-5 text-lg sm:text-xl max-w-xl opacity-80">
                Spin the reels, place your bets, and chase the neon — experience instant wins with polished
                animations and a premium casino vibe.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 justify-center lg:justify-start">
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-400 to-pink-500 text-black font-semibold px-6 py-3 rounded-2xl shadow-2xl"
                  href="#play"
                >
                  <Sparkles className="w-5 h-5" />
                  Play Now
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 border border-zinc-700 px-6 py-3 rounded-2xl"
                  href="#learn"
                >
                  How it Works
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Right column: Animated scene */}
          <div className="w-full lg:w-6/12 flex justify-center lg:justify-end">
            <div className="relative w-[420px] h-[340px]">

              {/* Slot machine card */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="relative bg-gradient-to-b from-zinc-800/70 to-black/60 rounded-3xl p-4 shadow-2xl border border-zinc-700 backdrop-blur-lg"
                style={{ width: 340 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(255,0,102,0.45)]" />
                    <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(255,200,60,0.35)]" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(60,220,150,0.35)]" />
                  </div>

                  <div className="text-sm opacity-80 tracking-wider">AUTO BET: <span className="font-semibold text-amber-300">OFF</span></div>
                </div>

                <div className="flex justify-center">
                  <div className="bg-zinc-900/60 border border-zinc-700 rounded-xl p-3 w-[280px]">
                    <div className="flex gap-3 justify-center">
                      <Reel symbolSet={["🍒", "7", "🔔", "🍋", "⭐"]} delay={0} />
                      <Reel symbolSet={["7", "🍒", "🍋", "⭐", "🔔"]} delay={0.12} />
                      <Reel symbolSet={["🔔", "⭐", "7", "🍒", "🍋"]} delay={0.24} />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-sm opacity-80">CREDITS <span className="font-bold ml-2">1,250</span></div>
                  <div className="flex items-center gap-3">
                    <button className="px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-400 text-emerald-300 text-sm">BET</button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-5 py-2 rounded-lg bg-gradient-to-r from-rose-500 to-pink-500 text-black font-semibold text-sm shadow-md"
                    >
                      SPIN
                    </motion.button>
                  </div>
                </div>

              </motion.div>

              {/* Floating casino chips */}
              <FloatingChips />

              {/* Small roulette wheel */}
              <motion.div
                initial={{ rotate: -12, scale: 0.9, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.8, type: "spring" }}
                className="absolute -left-10 -bottom-12 w-32 h-32 rounded-full border-4 border-zinc-800 shadow-xl bg-gradient-to-br from-red-600/30 to-green-600/10 flex items-center justify-center"
              >
                <RouletteWheel />
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// -----------------------------
// Helper components
// -----------------------------

function NeonSign({ text = "CASINO" }) {
  return (
    <span className="relative inline-block -mt-2">
      <span className="neon-text font-extrabold tracking-wider text-4xl sm:text-5xl">
        {text}
      </span>
      <style jsx>{`
        .neon-text{
          color: #fff;
          text-shadow:
            0 0 6px rgba(255,255,255,0.9),
            0 0 18px rgba(255,200,50,0.25),
            0 0 36px rgba(255,120,180,0.12),
            0 6px 24px rgba(0,0,0,0.6);
        }
        @keyframes neonFlicker {
          0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% { text-shadow: 0 0 10px rgba(255,255,255,0.9), 0 0 24px rgba(255,200,50,0.25); transform: translateY(0);} 
          20% { text-shadow: none; transform: translateY(-1px); }
          24% { text-shadow: 0 0 6px rgba(255,255,255,0.6); transform: translateY(1px); }
        }
        .neon-text{ animation: neonFlicker 3.6s infinite; }
      `}</style>
    </span>
  );
}

function Reel({ symbolSet = ["7", "🍒", "🔔"], delay = 0 }) {
  // use CSS animation to create an infinite slot reel scroll.
  const id = React.useMemo(() => Math.random().toString(36).slice(2, 9), []);
  const symbols = Array.from({ length: 9 }).map((_, i) => symbolSet[i % symbolSet.length]);

  return (
    <div className="w-16 h-20 overflow-hidden rounded-lg border border-zinc-700 bg-gradient-to-b from-black/60 to-zinc-900/60 flex items-center justify-center relative">
      <div className="w-full h-full flex items-center justify-center relative">
        <div
          className="reel-track text-2xl h-[200%] leading-[64px]"
          style={{ animationDelay: `${-delay}s` }}
          aria-hidden
        >
          {symbols.concat(symbols).map((s, idx) => (
            <div key={idx} className="flex items-center justify-center w-full h-16">
              <span className="select-none">{s}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .reel-track{
          display:block;
          animation: spinReel 3.1s linear infinite;
        }
        @keyframes spinReel{
          0%{ transform: translateY(0%); }
          100%{ transform: translateY(-50%); }
        }
      `}</style>
    </div>
  );
}

function FloatingChips(){
  return (
    <>
      <motion.div
        animate={{ y: [0, -14, 0], x: [0, 6, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-6 top-[-18px] w-14 h-14 rounded-full flex items-center justify-center"
      >
        <ChipSVG />
      </motion.div>

      <motion.div
        animate={{ y: [0, -18, 0], x: [0, -8, 0], rotate: [0, -6, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute right-[-10px] top-20 w-12 h-12 rounded-full flex items-center justify-center opacity-95"
      >
        <ChipSVG small />
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0], x: [0, 5, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
        className="absolute left-[-12px] bottom-10 w-11 h-11 rounded-full flex items-center justify-center"
      >
        <ChipSVG colorA="emerald" />
      </motion.div>
    </>
  );
}

function ChipSVG({ small = false, colorA = "rose" }){
  const size = small ? 36 : 56;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.06"/>
          <stop offset="1" stopColor="#000" stopOpacity="0.12"/>
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill="url(#g1)" stroke="#0f172a" strokeWidth="4" />
      <circle cx="32" cy="32" r="18" fill={colorA === 'rose' ? '#ff5c9e' : '#34d399'} />
      <g transform="translate(8,8)" opacity="0.95">
        <rect x="0" y="22" width="48" height="4" rx="2" fill="#fff" opacity="0.08" />
        <rect x="22" y="0" width="4" height="48" rx="2" fill="#fff" opacity="0.08" />
      </g>
    </svg>
  );
}

function RouletteWheel(){
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rg" x1="0" x2="1">
          <stop offset="0" stopColor="#111827" />
          <stop offset="1" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <circle cx="44" cy="44" r="40" fill="url(#rg)" stroke="#111827" strokeWidth="4" />
      <g transform="translate(44,44)">
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const x1 = Math.cos(angle) * 30;
          const y1 = Math.sin(angle) * 30;
          const x2 = Math.cos(angle) * 20;
          const y2 = Math.sin(angle) * 20;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i%2? '#e11d48':'#06b6d4'} strokeWidth={2} strokeLinecap="round" />;
        })}
        <circle r="12" fill="#0b1220" />
        <circle r="6" fill="#f59e0b" />
      </g>
    </svg>
  );
}
