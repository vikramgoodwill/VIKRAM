import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, CloudRain, Flame, Music, ListMusic, ChevronUp, Radio } from 'lucide-react';
import { TRACKS, YOUTUBE_PLAYLIST_ID } from '../data/cafeData';
import { Track } from '../types';
import { soundEngine } from '../utils/audioSynth';

interface Props {
  currentTrackIndex: number;
  setCurrentTrackIndex: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  isRainActive: boolean;
  setIsRainActive: (active: boolean) => void;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export const YouTubeAudioPlayer: React.FC<Props> = ({
  currentTrackIndex,
  setCurrentTrackIndex,
  isPlaying,
  setIsPlaying,
  isRainActive,
  setIsRainActive
}) => {
  const [playerReady, setPlayerReady] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(252);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [isCampfireActive, setIsCampfireActive] = useState(false);

  const playerRef = useRef<any>(null);
  const currentTrack: Track = TRACKS[currentTrackIndex] || TRACKS[0];

  // Load YouTube iFrame API
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        initPlayer();
      };
    } else {
      initPlayer();
    }

    function initPlayer() {
      if (playerRef.current) return;
      playerRef.current = new window.YT.Player('youtube-hidden-player', {
        height: '0',
        width: '0',
        videoId: YOUTUBE_PLAYLIST_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          rel: 0,
          showinfo: 0,
          modestbranding: 1,
          playsinline: 1,
          start: currentTrack.timestamp
        },
        events: {
          onReady: () => {
            setPlayerReady(true);
            playerRef.current?.setVolume(volume);
          },
          onStateChange: (event: any) => {
            if (event.data === window.YT?.PlayerState?.ENDED) {
              handleNext();
            }
          }
        }
      });
    }
  }, []);

  // Update playback status
  useEffect(() => {
    if (!playerReady || !playerRef.current) return;
    try {
      if (isPlaying) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    } catch (e) {
      console.log('YouTube player interaction error:', e);
    }
  }, [isPlaying, playerReady]);

  // Handle Track Change
  useEffect(() => {
    if (!playerReady || !playerRef.current) return;
    try {
      playerRef.current.seekTo(currentTrack.timestamp, true);
      if (isPlaying) {
        playerRef.current.playVideo();
      }
    } catch (e) {
      console.log('Track seek error:', e);
    }
  }, [currentTrackIndex, playerReady]);

  // Progress Tracker Interval
  useEffect(() => {
    const interval = setInterval(() => {
      if (playerReady && playerRef.current && typeof playerRef.current.getCurrentTime === 'function') {
        try {
          const cur = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 252;
          setCurrentTime(Math.floor(cur));
          setDuration(Math.floor(dur));
        } catch (e) {
          // ignore
        }
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [playerReady]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseInt(e.target.value, 10);
    setVolume(newVol);
    if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
      playerRef.current.setVolume(newVol);
    }
    if (newVol === 0) setIsMuted(true);
    else setIsMuted(false);
  };

  const toggleMute = () => {
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.unMute();
      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  };

  const toggleRain = () => {
    const active = soundEngine.toggleRain(0.25);
    setIsRainActive(active);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <>
      {/* Hidden YouTube Container */}
      <div className="absolute top-0 left-0 w-0 h-0 overflow-hidden opacity-0 pointer-events-none">
        <div id="youtube-hidden-player" />
      </div>

      {/* Playlist Drawer */}
      {showPlaylist && (
        <div className="fixed bottom-24 right-4 md:right-12 z-40 w-80 md:w-96 glass-card rounded-2xl p-4 border border-amber-500/20 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-5">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-amber-500/10">
            <div className="flex items-center gap-2">
              <ListMusic className="w-5 h-5 text-amber-400" />
              <span className="font-cinzel font-bold text-amber-200 text-sm">MUSAFIR PLAYLIST</span>
            </div>
            <button
              onClick={() => setShowPlaylist(false)}
              className="text-xs text-amber-400 hover:text-amber-200 px-2 py-1 rounded bg-amber-950/40"
            >
              Close
            </button>
          </div>

          <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
            {TRACKS.map((track, idx) => (
              <button
                key={track.id}
                onClick={() => {
                  setCurrentTrackIndex(idx);
                  setIsPlaying(true);
                  setShowPlaylist(false);
                }}
                className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center justify-between text-xs ${
                  idx === currentTrackIndex
                    ? 'bg-amber-500/20 text-amber-300 font-medium border border-amber-500/30'
                    : 'hover:bg-amber-950/40 text-amber-200/70 hover:text-amber-100'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0 pr-2">
                  <span className="font-mono text-amber-500/60 w-4">{idx + 1}.</span>
                  <div className="truncate">
                    <p className="font-medium truncate">{track.title}</p>
                    <p className="text-[10px] text-amber-400/50 truncate">{track.artist}</p>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-amber-500/60 shrink-0">{track.duration}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Glassmorphism Player Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 glass-player px-4 py-3 md:px-8 md:py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Track Info & Equalizer */}
          <div className="flex items-center gap-3 w-full md:w-1/3">
            <div className="relative group shrink-0">
              <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-amber-800 to-amber-950 border border-amber-500/30 flex items-center justify-center overflow-hidden ${isPlaying ? 'shadow-[0_0_15px_rgba(245,158,11,0.3)]' : ''}`}>
                <Radio className={`w-6 h-6 text-amber-400 transition-transform ${isPlaying ? 'animate-pulse scale-105' : ''}`} />
              </div>
              {/* Equalizer animation */}
              {isPlaying && (
                <div className="absolute inset-0 bg-amber-950/60 flex items-center justify-center gap-1 px-2">
                  <span className="w-1 bg-amber-400 rounded-full h-3 animate-bounce [animation-delay:0.1s]" />
                  <span className="w-1 bg-amber-400 rounded-full h-5 animate-bounce [animation-delay:0.3s]" />
                  <span className="w-1 bg-amber-400 rounded-full h-2 animate-bounce [animation-delay:0.2s]" />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-400/80 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  {currentTrack.genre}
                </span>
                <span className="text-[10px] text-amber-400/50">YOUTUBE SOURCE</span>
              </div>
              <h4 className="font-medium text-amber-100 text-sm md:text-base truncate mt-0.5">
                {currentTrack.title}
              </h4>
              <p className="text-xs text-amber-300/60 truncate font-handwriting text-sm">
                {currentTrack.artist}
              </p>
            </div>
          </div>

          {/* Central Controls & Progress Bar */}
          <div className="flex flex-col items-center gap-1.5 w-full md:w-1/3">
            <div className="flex items-center gap-4">
              <button
                onClick={handlePrev}
                className="p-2 text-amber-300/70 hover:text-amber-100 hover:bg-amber-500/10 rounded-full transition-all"
                title="Previous Track"
              >
                <SkipBack className="w-5 h-5" />
              </button>

              <button
                onClick={togglePlay}
                className="p-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-amber-950 rounded-full font-bold shadow-lg shadow-amber-500/20 hover:scale-105 hover:brightness-110 active:scale-95 transition-all"
                title={isPlaying ? "Pause Music" : "Play Music"}
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
              </button>

              <button
                onClick={handleNext}
                className="p-2 text-amber-300/70 hover:text-amber-100 hover:bg-amber-500/10 rounded-full transition-all"
                title="Next Track"
              >
                <SkipForward className="w-5 h-5" />
              </button>
            </div>

            {/* Time Bar */}
            <div className="flex items-center gap-2 w-full max-w-sm text-[11px] font-mono text-amber-400/60">
              <span>{formatTime(currentTime)}</span>
              <div className="flex-1 h-1.5 bg-amber-950/80 rounded-full overflow-hidden border border-amber-500/20 relative">
                <div
                  className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (currentTime / (duration || 252)) * 100)}%` }}
                />
              </div>
              <span>{formatTime(duration || 252)}</span>
            </div>
          </div>

          {/* Right Controls: Ambient SFX & Playlist Toggle */}
          <div className="flex items-center justify-end gap-2.5 w-full md:w-1/3">
            {/* Ambient Rain Button */}
            <button
              onClick={toggleRain}
              className={`p-2.5 rounded-xl border text-xs flex items-center gap-1.5 transition-all ${
                isRainActive
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                  : 'bg-amber-950/40 text-amber-400/60 border-amber-500/10 hover:text-amber-200'
              }`}
              title="Toggle Soft Mountain Rain Sound"
            >
              <CloudRain className="w-4 h-4" />
              <span className="hidden lg:inline text-[11px]">Rain SFX</span>
            </button>

            {/* Volume */}
            <div className="hidden sm:flex items-center gap-1.5 bg-amber-950/40 px-2.5 py-1.5 rounded-xl border border-amber-500/10">
              <button onClick={toggleMute} className="text-amber-400/70 hover:text-amber-200">
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 h-1 bg-amber-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            {/* Playlist Drawer Toggle */}
            <button
              onClick={() => setShowPlaylist(!showPlaylist)}
              className="p-2.5 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 rounded-xl border border-amber-500/30 flex items-center gap-1.5 text-xs transition-all"
            >
              <ListMusic className="w-4 h-4" />
              <span className="font-semibold">{TRACKS.length} Tracks</span>
              <ChevronUp className={`w-3.5 h-3.5 transition-transform ${showPlaylist ? 'rotate-180' : ''}`} />
            </button>
          </div>

        </div>
      </div>
    </>
  );
};
