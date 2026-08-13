import React, { useState } from 'react';
import { Coffee, Flame, Sparkles, Volume2, Disc, Ticket, MapPin, Bus } from 'lucide-react';
import { soundEngine } from '../utils/audioSynth';
import { AUTHENTIC_LABELS } from '../data/cafeData';

interface Props {
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  sipCount: number;
  setSipCount: React.Dispatch<React.SetStateAction<number>>;
  onOpenMenu: () => void;
  onOpenPostcards: () => void;
}

export const CentralVisualObject: React.FC<Props> = ({
  isPlaying,
  setIsPlaying,
  sipCount,
  setSipCount,
  onOpenMenu,
  onOpenPostcards
}) => {
  const [steamPuff, setSteamPuff] = useState(false);

  const handleSipChai = () => {
    soundEngine.playChaiSound();
    setSipCount((prev) => prev + 1);
    setSteamPuff(true);
    setTimeout(() => setSteamPuff(false), 800);
  };

  const handleCassetteClick = () => {
    soundEngine.playCassetteClick();
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto my-6 px-4">
      
      {/* Decorative Pinned Authentic Travel Tickets & Stamps */}
      <div className="hidden lg:flex justify-between items-center mb-3 text-xs text-amber-300/70 font-mono px-2">
        <div className="flex items-center gap-2 bg-amber-950/60 px-3 py-1 rounded-full border border-amber-500/20 backdrop-blur">
          <Ticket className="w-3.5 h-3.5 text-amber-400" />
          <span>INDIAN RAILWAYS • SLEEPER CLASS • BERTH 42U</span>
        </div>
        <div className="flex items-center gap-2 bg-amber-950/60 px-3 py-1 rounded-full border border-amber-500/20 backdrop-blur">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <span>PARVATI VALLEY • OLD MANALI HIGHWAY</span>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-6 md:p-10 border border-amber-500/30 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
        
        {/* Background glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 via-transparent to-amber-900/20 pointer-events-none" />

        {/* Top Status Bar & Slang */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-amber-500/15">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-emerald-300/90 font-medium bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-500/30">
              CAFE OPEN • 18°C KASOL MIST
            </span>
          </div>

          {/* Quick authentic slang tags */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs bg-amber-500/10 text-amber-300 px-3 py-1 rounded-full border border-amber-500/20 font-handwriting text-sm">
              "Bhai Ek Extra Elaichi Chai!"
            </span>
            <span className="text-xs bg-amber-500/10 text-amber-300 px-3 py-1 rounded-full border border-amber-500/20 font-sans-clean">
              ₹20/Kulhad
            </span>
          </div>
        </div>

        {/* Central Grid: Kulhad Chai & Cassette Player */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Kulhad Chai Interactive Art */}
          <div className="flex flex-col items-center text-center group relative">
            <div
              onClick={handleSipChai}
              className="relative cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 p-2"
              title="Click or press 'C' to sip hot Kulhad Chai!"
            >
              {/* Animated Steam Streams */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-2 pointer-events-none z-20">
                <span className="w-2 h-10 bg-amber-200/40 rounded-full blur-xs animate-steam-1" />
                <span className="w-2.5 h-12 bg-amber-100/50 rounded-full blur-xs animate-steam-2" />
                <span className="w-1.5 h-8 bg-amber-300/30 rounded-full blur-xs animate-steam-3" />
              </div>

              {/* Steam Puff Effect on Click */}
              {steamPuff && (
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-amber-200/90 text-amber-950 font-bold px-3 py-1 rounded-full text-xs animate-bounce shadow-lg z-30 font-handwriting text-base">
                  ☕ Sip & Smell Cardamom!
                </div>
              )}

              {/* Kulhad Artwork Image Container */}
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-3xl overflow-hidden border-2 border-amber-500/40 shadow-2xl relative group-hover:border-amber-400/80 transition-all bg-amber-950">
                <img
                  src="/src/assets/images/musafir_kulhad_chai_1786603380158.jpg"
                  alt="Steaming Hot Kulhad Chai"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-950/80 via-transparent to-transparent" />
                
                {/* Chai Sip Counter badge */}
                <div className="absolute bottom-3 inset-x-3 bg-amber-950/80 backdrop-blur p-2 rounded-xl border border-amber-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-amber-200">
                    <Coffee className="w-4 h-4 text-amber-400" />
                    <span className="font-medium">Kulhad Chai</span>
                  </div>
                  <span className="text-xs bg-amber-500/20 text-amber-300 font-mono px-2 py-0.5 rounded-md border border-amber-500/30">
                    {sipCount} Sips
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-amber-400/70 mt-3 font-handwriting text-lg">
              ✨ Tap Chai cup or press <kbd className="px-1.5 py-0.5 bg-amber-950/80 rounded border border-amber-500/30 font-mono text-xs">C</kbd> to take a sip!
            </p>
          </div>

          {/* Retro Cassette Deck & Travel Journal Notes */}
          <div className="flex flex-col gap-4">
            
            {/* Cassette Deck Box */}
            <div
              onClick={handleCassetteClick}
              className="glass-card-light rounded-2xl p-5 border border-amber-500/30 cursor-pointer hover:border-amber-400/60 transition-all group relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Disc className={`w-5 h-5 text-amber-400 ${isPlaying ? 'animate-spin' : ''}`} />
                  <span className="font-cinzel text-xs font-bold text-amber-200">
                    RETRO CASSETTE DECK
                  </span>
                </div>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded uppercase font-mono">
                  {isPlaying ? 'PLAYING TAPE' : 'TAPE STOPPED'}
                </span>
              </div>

              {/* Tape Reels Visual */}
              <div className="bg-stone-950/80 rounded-xl p-4 border border-amber-500/20 flex items-center justify-around my-2">
                <div className={`w-12 h-12 rounded-full border-4 border-amber-700 flex items-center justify-center bg-stone-900 ${isPlaying ? 'animate-reel' : ''}`}>
                  <div className="w-4 h-4 rounded-full bg-amber-500/80 border border-stone-900" />
                </div>
                <div className="h-1 flex-1 mx-4 bg-amber-900/40 rounded relative overflow-hidden">
                  <div className={`h-full bg-amber-500/80 transition-all duration-1000 ${isPlaying ? 'w-full' : 'w-1/3'}`} />
                </div>
                <div className={`w-12 h-12 rounded-full border-4 border-amber-700 flex items-center justify-center bg-stone-900 ${isPlaying ? 'animate-reel' : ''}`}>
                  <div className="w-4 h-4 rounded-full bg-amber-500/80 border border-stone-900" />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-amber-400/80 mt-2">
                <span className="font-handwriting text-sm">Tape Side A: 'Safarnama & Acoustic Classics'</span>
                <span className="font-mono text-[11px] text-amber-300/70 group-hover:text-amber-200">
                  {isPlaying ? 'Click to Pause ⏸' : 'Click to Play ▶'}
                </span>
              </div>
            </div>

            {/* Quick Action Buttons: Menu & Memory Wall */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={onOpenMenu}
                className="p-3 bg-gradient-to-r from-amber-700/50 to-amber-800/50 hover:from-amber-600/60 hover:to-amber-700/60 text-amber-100 rounded-2xl border border-amber-500/30 text-xs font-medium flex items-center justify-center gap-2 transition-all shadow-md group"
              >
                <Flame className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
                <span>Pahadi Menu</span>
              </button>

              <button
                onClick={onOpenPostcards}
                className="p-3 bg-gradient-to-r from-amber-900/60 to-stone-900/60 hover:from-amber-800/60 hover:to-stone-800/60 text-amber-100 rounded-2xl border border-amber-500/30 text-xs font-medium flex items-center justify-center gap-2 transition-all shadow-md group"
              >
                <Sparkles className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
                <span>Leave Postcard</span>
              </button>
            </div>

          </div>

        </div>

        {/* Authentic Labels Marquee / Ribbon */}
        <div className="mt-8 pt-4 border-t border-amber-500/10 flex flex-wrap items-center justify-center gap-3">
          {AUTHENTIC_LABELS.map((item, index) => (
            <span
              key={index}
              className="text-[11px] font-mono bg-amber-950/60 text-amber-300/80 px-3 py-1 rounded-full border border-amber-500/20 flex items-center gap-1.5"
            >
              • {item.text}
            </span>
          ))}
        </div>

      </div>
    </div>
  );
};
