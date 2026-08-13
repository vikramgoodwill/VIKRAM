import React from 'react';
import { X, Keyboard, Sparkles } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Space', desc: 'Play / Pause Background Acoustic Playlist' },
    { key: 'C', desc: 'Sip Hot Kulhad Chai (Audio + Steam Effect)' },
    { key: 'R', desc: 'Toggle Gentle Mountain Rain Audio SFX' },
    { key: 'M', desc: 'Open Pahadi Cafe Menu' },
    { key: 'P', desc: 'Open Postcards Guestbook' },
    { key: 'K', desc: 'Toggle Keyboard Shortcuts Guide' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-card rounded-3xl w-full max-w-md p-6 border border-amber-500/30 shadow-2xl relative">
        <div className="flex items-center justify-between pb-4 border-b border-amber-500/20 mb-4">
          <div className="flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-amber-400" />
            <h3 className="font-cinzel text-lg text-amber-100 font-bold">
              CAFE SHORTCUT KEYS
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-amber-950/60 text-amber-400 hover:text-amber-100 hover:bg-amber-500/20 border border-amber-500/20 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          {shortcuts.map((sc) => (
            <div
              key={sc.key}
              className="flex items-center justify-between p-2.5 rounded-xl bg-amber-950/40 border border-amber-500/15 text-xs"
            >
              <span className="text-amber-200/90">{sc.desc}</span>
              <kbd className="px-2.5 py-1 bg-amber-500/20 text-amber-300 font-mono font-bold rounded-md border border-amber-500/40 shadow-inner">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-3 border-t border-amber-500/15 text-center text-xs text-amber-400/60 font-handwriting text-base">
          "Press any key on your keyboard anytime while exploring the cafe!"
        </div>
      </div>
    </div>
  );
};
