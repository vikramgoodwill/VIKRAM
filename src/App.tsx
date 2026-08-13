import React, { useState, useEffect } from 'react';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { YouTubeAudioPlayer } from './components/YouTubeAudioPlayer';
import { CentralVisualObject } from './components/CentralVisualObject';
import { QuoteRotator } from './components/QuoteRotator';
import { NostalgicMenuDrawer } from './components/NostalgicMenuDrawer';
import { MemoryWallModal } from './components/MemoryWallModal';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { INITIAL_POSTCARDS, TRACKS } from './data/cafeData';
import { MemoryPostcard } from './types';
import { soundEngine } from './utils/audioSynth';
import { Coffee, CloudRain, Flame, Mail, Keyboard, Sparkles, MapPin, Radio, Heart } from 'lucide-react';

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRainActive, setIsRainActive] = useState(false);
  const [sipCount, setSipCount] = useState(0);

  // Modals state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPostcardsOpen, setIsPostcardsOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);

  // Postcards state
  const [postcards, setPostcards] = useState<MemoryPostcard[]>(INITIAL_POSTCARDS);

  // Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore shortcut keys if typing inside input or textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          soundEngine.playCassetteClick();
          setIsPlaying((prev) => !prev);
          break;
        case 'KeyC':
          e.preventDefault();
          soundEngine.playChaiSound();
          setSipCount((prev) => prev + 1);
          break;
        case 'KeyR':
          e.preventDefault();
          const rainOn = soundEngine.toggleRain(0.25);
          setIsRainActive(rainOn);
          break;
        case 'KeyM':
          e.preventDefault();
          setIsMenuOpen((prev) => !prev);
          break;
        case 'KeyP':
          e.preventDefault();
          setIsPostcardsOpen((prev) => !prev);
          break;
        case 'KeyK':
          e.preventDefault();
          setIsShortcutsOpen((prev) => !prev);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAddPostcard = (card: MemoryPostcard) => {
    setPostcards((prev) => [card, ...prev]);
  };

  const handleOrderChai = () => {
    soundEngine.playChaiSound();
    setSipCount((prev) => prev + 1);
    setIsMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-amber-950 text-amber-100 font-sans-clean overflow-x-hidden pb-32">
      
      {/* Background Image Layer */}
      <div className="fixed inset-0 z-0">
        <img
          src="/src/assets/images/musafir_cafe_hero_1786603354641.jpg"
          alt="Musafir Cafe Atmosphere"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35 filter brightness-90 saturate-120 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-amber-950 via-amber-950/80 to-amber-950/60" />
      </div>

      {/* Particle & Rain Canvas */}
      <BackgroundCanvas isRainActive={isRainActive} />

      {/* Top Navbar Header */}
      <header className="relative z-20 max-w-7xl mx-auto px-4 pt-6 pb-2 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Hindi Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-800 border border-amber-400/30 flex items-center justify-center shadow-lg shadow-amber-900/50">
            <Coffee className="w-5 h-5 text-amber-200" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-cinzel font-extrabold text-xl md:text-2xl tracking-wider text-amber-100">
                MUSAFIR CAFE
              </h1>
              <span className="font-hindi text-sm text-amber-400/90 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                मुसाफ़िर कैफ़े
              </span>
            </div>
            <p className="text-[11px] text-amber-300/70 font-handwriting text-base">
              Where journeys rest & stories begin • Old Manali Highway
            </p>
          </div>
        </div>

        {/* Top Quick Actions Bar */}
        <div className="flex flex-wrap items-center gap-2">
          
          <button
            onClick={() => setIsMenuOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-amber-900/60 hover:bg-amber-800/70 border border-amber-500/30 text-xs font-medium text-amber-200 flex items-center gap-1.5 transition-all backdrop-blur"
          >
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>Pahadi Menu</span>
          </button>

          <button
            onClick={() => setIsPostcardsOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-amber-900/60 hover:bg-amber-800/70 border border-amber-500/30 text-xs font-medium text-amber-200 flex items-center gap-1.5 transition-all backdrop-blur"
          >
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <span>Postcards ({postcards.length})</span>
          </button>

          <button
            onClick={() => {
              const active = soundEngine.toggleRain(0.25);
              setIsRainActive(active);
            }}
            className={`px-3 py-2 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-all backdrop-blur ${
              isRainActive
                ? 'bg-amber-500/30 text-amber-200 border-amber-400/60'
                : 'bg-amber-950/60 text-amber-300/70 border-amber-500/20 hover:text-amber-100'
            }`}
            title="Toggle Rain Audio"
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>Rain {isRainActive ? 'ON' : 'OFF'}</span>
          </button>

          <button
            onClick={() => setIsShortcutsOpen(true)}
            className="p-2 rounded-xl bg-amber-950/60 text-amber-400/80 hover:text-amber-200 border border-amber-500/20 transition-all backdrop-blur"
            title="Keyboard Shortcuts Guide [K]"
          >
            <Keyboard className="w-4 h-4" />
          </button>
        </div>

      </header>

      {/* Main Content Area */}
      <main className="relative z-20 max-w-7xl mx-auto px-4 mt-4 space-y-8">
        
        {/* Large Memorable Title Section */}
        <section className="text-center space-y-3 pt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 font-mono mb-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
            <span>NOSTALGIC HILL STATION RETREAT • ACOUSTIC PLAYLIST</span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 drop-shadow-md">
            मुसाफ़िर कैफ़े
          </h2>

          <p className="max-w-xl mx-auto text-amber-200/80 text-sm md:text-base font-handwriting text-2xl leading-relaxed">
            "A quiet sanctuary for lost wanderers, damp mountain rain, hot kulhad chai, and long-lost summer songs."
          </p>
        </section>

        {/* Central Visual Interactive Object */}
        <CentralVisualObject
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          sipCount={sipCount}
          setSipCount={setSipCount}
          onOpenMenu={() => setIsMenuOpen(true)}
          onOpenPostcards={() => setIsPostcardsOpen(true)}
        />

        {/* Rotating Nostalgic Quotes Section */}
        <QuoteRotator />

        {/* Footer Nostalgia Tagline */}
        <footer className="text-center pt-8 pb-4 text-xs text-amber-400/50 font-mono space-y-2">
          <div className="flex items-center justify-center gap-2">
            <span>Crafted for Travelers</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-amber-400/70">
              Made with <Heart className="w-3 h-3 text-red-500 fill-current inline" /> & Pahadi Chai
            </span>
          </div>
          <p className="text-[10px] text-amber-500/40 font-sans-clean">
            Press <kbd className="px-1 bg-amber-950 rounded border border-amber-500/20">Space</kbd> for Music • <kbd className="px-1 bg-amber-950 rounded border border-amber-500/20">C</kbd> for Chai • <kbd className="px-1 bg-amber-950 rounded border border-amber-500/20">R</kbd> for Rain
          </p>
        </footer>

      </main>

      {/* Fixed Glassmorphism Bottom Music Player */}
      <YouTubeAudioPlayer
        currentTrackIndex={currentTrackIndex}
        setCurrentTrackIndex={setCurrentTrackIndex}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        isRainActive={isRainActive}
        setIsRainActive={setIsRainActive}
      />

      {/* Modals */}
      <NostalgicMenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOrderChai={handleOrderChai}
      />

      <MemoryWallModal
        isOpen={isPostcardsOpen}
        onClose={() => setIsPostcardsOpen(false)}
        postcards={postcards}
        onAddPostcard={handleAddPostcard}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

    </div>
  );
}
