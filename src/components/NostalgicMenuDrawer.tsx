import React from 'react';
import { X, Coffee, Flame, Wheat, Disc, Mail, Sparkles, ShoppingBag } from 'lucide-react';
import { CAFE_MENU } from '../data/cafeData';
import { soundEngine } from '../utils/audioSynth';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onOrderChai: () => void;
}

export const NostalgicMenuDrawer: React.FC<Props> = ({ isOpen, onClose, onOrderChai }) => {
  if (!isOpen) return null;

  const handleItemClick = (id: string) => {
    if (id === 'm1') {
      onOrderChai();
    } else {
      soundEngine.playBrassBell();
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Coffee': return <Coffee className="w-5 h-5 text-amber-400" />;
      case 'Flame': return <Flame className="w-5 h-5 text-amber-400" />;
      case 'Wheat': return <Wheat className="w-5 h-5 text-amber-400" />;
      case 'Disc': return <Disc className="w-5 h-5 text-amber-400" />;
      case 'Mail': return <Mail className="w-5 h-5 text-amber-400" />;
      default: return <Sparkles className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-card rounded-3xl w-full max-w-xl p-6 md:p-8 border border-amber-500/30 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-amber-500/20 mb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400/80">
              PARVATI VALLEY SPECIALS
            </span>
            <h3 className="font-hindi text-2xl text-amber-100 mt-0.5">
              मुसाफ़िर कैफ़े मेनू (Cafe Menu)
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-amber-950/60 text-amber-400 hover:text-amber-100 hover:bg-amber-500/20 border border-amber-500/20 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu Items List */}
        <div className="space-y-4">
          {CAFE_MENU.map((item) => (
            <div
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className="glass-card-light p-4 rounded-2xl border border-amber-500/20 hover:border-amber-400/60 transition-all cursor-pointer group flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 shrink-0 group-hover:scale-110 transition-transform">
                  {getIcon(item.icon)}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-medium text-amber-100 text-sm md:text-base">
                      {item.name}
                    </h4>
                    <span className="font-hindi text-xs text-amber-300/80">
                      ({item.hindiName})
                    </span>
                    {item.tag && (
                      <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono border border-amber-500/30">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-amber-300/70 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end shrink-0">
                <span className="font-mono text-base font-bold text-amber-300">
                  {item.price}
                </span>
                <span className="text-[10px] text-amber-400/60 mt-1 group-hover:text-amber-200">
                  Tap to Order
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-6 pt-4 border-t border-amber-500/15 text-center text-xs text-amber-400/60 font-handwriting text-base">
          "All teas are prepared with pure Pahadi love and fresh cardamom. Payment accepted in smiles or travel stories!"
        </div>

      </div>
    </div>
  );
};
