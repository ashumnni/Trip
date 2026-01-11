
import React, { useState } from 'react';

const CATEGORIES = ['All', 'Cultural', 'Adventure', 'Relax', 'Nature'];

const FEATURED = [
  { 
    id: 'india-1', 
    name: 'Varanasi', 
    country: 'India', 
    img: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    price: '$$',
    tags: ['Cultural', 'Relax'],
    description: 'The spiritual heart of India, where ancient rituals meet the timeless Ganges.'
  },
  { 
    id: 'nepal-1', 
    name: 'Kathmandu', 
    country: 'Nepal', 
    img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    price: '$',
    tags: ['Adventure', 'Cultural'],
    description: 'A city of ancient stupas, colorful markets, and the gateway to the Himalayas.'
  },
  { 
    id: '3', 
    name: 'Kyoto', 
    country: 'Japan', 
    img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    price: '$$',
    tags: ['Cultural', 'Nature'],
    description: 'Classical Buddhist temples, as well as gardens and imperial palaces.'
  },
  { 
    id: '4', 
    name: 'Banff', 
    country: 'Canada', 
    img: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    price: '$$',
    tags: ['Nature', 'Adventure'],
    description: 'Turquoise glacial lakes and soaring mountain peaks.'
  },
];

export const FeaturedDestinations: React.FC<{ onSelect: (q: string) => void }> = ({ onSelect }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [savedDestinations, setSavedDestinations] = useState<string[]>([]);

  const handleToggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedDestinations(prev => 
      prev.includes(id) 
        ? prev.filter(savedId => savedId !== id) 
        : [...prev, id]
    );
  };

  const filteredDestinations = activeCategory === 'All' 
    ? FEATURED 
    : FEATURED.filter(dest => dest.tags.includes(activeCategory));

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Curated Expeditions
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">
              Global <span className="text-blue-600 italic">Highlights</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Explore the world through our AI's lens. From the ghats of India to the peaks of Nepal, find your next core memory.
            </p>
          </div>

          <div className="flex flex-col items-end gap-6">
            {savedDestinations.length > 0 && (
              <div className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-red-100">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                {savedDestinations.length} Saved Destinations
              </div>
            )}
            <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-2xl">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                      ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredDestinations.map((dest) => {
            const isSaved = savedDestinations.includes(dest.id);
            return (
              <div 
                key={dest.id}
                onClick={() => onSelect(`${dest.name}, ${dest.country}`)}
                className="group cursor-pointer relative flex flex-col h-full bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 hover:border-blue-200 transition-all duration-700 hover:shadow-2xl"
              >
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img 
                    src={dest.img} 
                    alt={dest.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                  
                  <button 
                    onClick={(e) => handleToggleSave(e, dest.id)}
                    aria-label={isSaved ? "Unsave destination" : "Save destination"}
                    className={`absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 z-20 ${
                      isSaved 
                        ? 'bg-red-500 text-white shadow-lg' 
                        : 'bg-white/20 backdrop-blur-xl text-white hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    <svg className={`w-5 h-5 transition-transform duration-300 active:scale-125 ${isSaved ? 'fill-current' : 'fill-none'}`} viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>

                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-white mb-2">
                      <svg className="w-3.5 h-3.5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      {dest.rating}
                      <span className="mx-1 opacity-40">•</span>
                      {dest.price}
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">{dest.name}</h3>
                    <p className="text-white/80 text-sm font-medium">{dest.country}</p>
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
                    {dest.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {dest.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
