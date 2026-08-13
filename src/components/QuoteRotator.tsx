import React, { useEffect, useState } from 'react';
import { Quote } from '../types';
import { ROTATING_QUOTES } from '../data/cafeData';
import { Quote as QuoteIcon, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const QuoteRotator: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [index]);

  const handleNext = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % ROTATING_QUOTES.length);
      setFade(true);
    }, 300);
  };

  const handlePrev = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev - 1 + ROTATING_QUOTES.length) % ROTATING_QUOTES.length);
      setFade(true);
    }, 300);
  };

  const quote: Quote = ROTATING_QUOTES[index];

  return (
    <div className="relative w-full max-w-2xl mx-auto px-4">
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-amber-500/20 shadow-2xl relative overflow-hidden group">
        
        {/* Glow ambient accent */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center justify-between mb-4 border-b border-amber-500/10 pb-3">
          <div className="flex items-center gap-2">
            <QuoteIcon className="w-5 h-5 text-amber-400 opacity-80" />
            <span className="text-xs uppercase tracking-widest font-semibold text-amber-400/70 font-sans-clean">
              CAFE LOGBOOK MEMORIES
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="text-[11px] font-mono text-amber-400/60">
              {index + 1} / {ROTATING_QUOTES.length}
            </span>
          </div>
        </div>

        {/* Content with transition */}
        <div className={`transition-opacity duration-300 min-h-[110px] flex flex-col justify-center ${fade ? 'opacity-100' : 'opacity-0'}`}>
          {quote.hindiText && (
            <p className="font-hindi text-xl md:text-2xl text-amber-200 leading-relaxed mb-2 font-medium">
              "{quote.hindiText}"
            </p>
          )}
          <p className="font-handwriting text-2xl md:text-3xl text-amber-100/90 leading-snug">
            "{quote.englishText}"
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-amber-400/60 gap-2 border-t border-amber-500/10 pt-3">
            <span className="font-semibold text-amber-300">
              — {quote.author}
            </span>
            {quote.context && (
              <span className="text-[11px] italic text-amber-400/50">
                📍 {quote.context}
              </span>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-4 pt-2">
          <button
            onClick={handlePrev}
            className="p-1.5 rounded-lg bg-amber-950/40 text-amber-400/70 hover:text-amber-200 hover:bg-amber-500/20 border border-amber-500/10 transition-all text-xs flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Prev Memory</span>
          </button>

          {/* Progress dots */}
          <div className="flex items-center gap-1.5">
            {ROTATING_QUOTES.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setFade(false);
                  setTimeout(() => {
                    setIndex(i);
                    setFade(true);
                  }, 200);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-6 bg-amber-400' : 'w-1.5 bg-amber-500/30 hover:bg-amber-500/50'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-1.5 rounded-lg bg-amber-950/40 text-amber-400/70 hover:text-amber-200 hover:bg-amber-500/20 border border-amber-500/10 transition-all text-xs flex items-center gap-1"
          >
            <span className="hidden sm:inline">Next Memory</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
