
import React, { useState } from 'react';

interface HeroProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const VIBES = [
  { label: 'Hyper-Local', icon: '📍', query: 'Deep-dive local culture and hidden neighborhoods' },
  { label: 'Wilderness', icon: '🌲', query: 'Untouched nature and rugged exploration' },
  { label: 'Culinary Noir', icon: '🍷', query: 'Speakeasies and world-class dining' },
  { label: 'Zen-Tech', icon: '⚡', query: 'Futuristic wellness and high-tech urban stays' },
];

export const Hero: React.FC<HeroProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center opacity-40 animate-slow-zoom"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1920')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/60 to-slate-950"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl px-6 text-center">
        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-[0.4em] mb-12 animate-in fade-in slide-in-from-top-8 duration-1000">
          Intelligence in Exploration
        </div>
        
        <h1 className="text-7xl md:text-[9rem] font-bold text-white mb-10 leading-[0.85] tracking-tighter drop-shadow-2xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
          CURATE YOUR <br/> <span className="text-blue-500 italic font-medium">REALITY.</span>
        </h1>
        
        <form onSubmit={handleSubmit} className="relative group max-w-3xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-500">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Blueprint your next journey..."
            className="w-full px-12 py-8 rounded-[3rem] text-2xl shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 pr-48 transition-all bg-white/5 border border-white/10 text-white backdrop-blur-2xl"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="absolute right-4 top-4 bottom-4 bg-blue-600 text-white px-10 rounded-[2.5rem] font-black text-xs uppercase tracking-widest hover:bg-blue-500 active:scale-95 transition-all disabled:opacity-50"
          >
            {isLoading ? 'Processing...' : 'Initiate'}
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-6 animate-in fade-in duration-1000 delay-700">
          {VIBES.map((vibe) => (
            <button
              key={vibe.label}
              onClick={() => onSearch(vibe.query)}
              className="px-8 py-4 rounded-[1.5rem] bg-white/5 border border-white/10 text-white/80 hover:bg-white hover:text-slate-950 transition-all flex items-center gap-4 group"
            >
              <span className="text-xl group-hover:scale-125 transition-all">{vibe.icon}</span>
              <span className="text-[10px] font-black uppercase tracking-widest">{vibe.label}</span>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.15); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 30s ease-in-out infinite alternate;
        }
      `}</style>
    </div>
  );
};
