import React, { useState } from 'react';
import { X, Mail, Plus, Send, Stamp, Sparkles, MapPin } from 'lucide-react';
import { MemoryPostcard } from '../types';
import { soundEngine } from '../utils/audioSynth';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  postcards: MemoryPostcard[];
  onAddPostcard: (card: MemoryPostcard) => void;
}

export const MemoryWallModal: React.FC<Props> = ({ isOpen, onClose, postcards, onAddPostcard }) => {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [year, setYear] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    soundEngine.playBrassBell();

    const newCard: MemoryPostcard = {
      id: `p_${Date.now()}`,
      name: name.trim(),
      location: location.trim() || 'Traveler Corner',
      year: year.trim() || 'Present Day',
      message: message.trim(),
      stamp: 'IRCTC MEMORY PASS',
      color: 'bg-amber-950/80'
    };

    onAddPostcard(newCard);
    setName('');
    setLocation('');
    setYear('');
    setMessage('');
    setShowForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-card rounded-3xl w-full max-w-2xl p-6 md:p-8 border border-amber-500/30 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-amber-500/20 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400/80">
                MUSAFIR GUESTBOOK
              </span>
            </div>
            <h3 className="font-cinzel text-xl md:text-2xl text-amber-100 mt-1">
              Traveler Postcard Wall
            </h3>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 text-xs font-medium flex items-center gap-1.5 transition-all"
            >
              {showForm ? 'View Wall' : <><Plus className="w-3.5 h-3.5" /> Write Postcard</>}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-amber-950/60 text-amber-400 hover:text-amber-100 hover:bg-amber-500/20 border border-amber-500/20 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Postcard Creation Form */}
        {showForm ? (
          <form onSubmit={handleSubmit} className="space-y-4 bg-amber-950/40 p-5 rounded-2xl border border-amber-500/20">
            <h4 className="font-handwriting text-2xl text-amber-200">
              "Leave a memory for future wanderers..."
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-mono text-amber-400/80 mb-1">YOUR NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram & Friends"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-stone-950/80 border border-amber-500/30 rounded-xl px-3 py-2 text-xs text-amber-100 focus:border-amber-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-amber-400/80 mb-1">LOCATION / ROUTE</label>
                <input
                  type="text"
                  placeholder="e.g. Manali - Leh Route"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-stone-950/80 border border-amber-500/30 rounded-xl px-3 py-2 text-xs text-amber-100 focus:border-amber-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-amber-400/80 mb-1">YEAR / MONTH</label>
                <input
                  type="text"
                  placeholder="e.g. Summer 2019"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full bg-stone-950/80 border border-amber-500/30 rounded-xl px-3 py-2 text-xs text-amber-100 focus:border-amber-400 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-amber-400/80 mb-1">YOUR NOSTALGIAC STORY / MESSAGE</label>
              <textarea
                required
                rows={4}
                placeholder="Write about the 3 AM station chai, a song you fell in love with, or a friend you traveled with..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-stone-950/80 border border-amber-500/30 rounded-xl px-3 py-2 text-xs text-amber-100 focus:border-amber-400 outline-none font-handwriting text-lg"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-amber-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg"
            >
              <Send className="w-4 h-4" />
              <span>Pin Postcard to Musafir Wall</span>
            </button>
          </form>
        ) : (
          /* Postcards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {postcards.map((card) => (
              <div
                key={card.id}
                className={`${card.color} p-5 rounded-2xl border border-amber-500/30 relative shadow-lg hover:border-amber-400/60 transition-all group overflow-hidden`}
              >
                {/* Stamp visual */}
                <div className="absolute top-3 right-3 opacity-30 group-hover:opacity-60 transition-opacity">
                  <Stamp className="w-8 h-8 text-amber-400" />
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-amber-400/70 font-mono mb-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>{card.location} • {card.year}</span>
                </div>

                <p className="font-handwriting text-xl text-amber-100 leading-snug my-2">
                  "{card.message}"
                </p>

                <div className="mt-3 pt-2 border-t border-amber-500/15 flex items-center justify-between text-xs text-amber-300">
                  <span className="font-semibold">— {card.name}</span>
                  <span className="text-[10px] font-mono text-amber-400/50 uppercase">{card.stamp}</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
