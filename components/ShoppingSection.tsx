
import React from 'react';
import { ShoppingItem } from '../types';

interface ShoppingSectionProps {
  items: ShoppingItem[];
}

export const ShoppingSection: React.FC<ShoppingSectionProps> = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="py-24 bg-slate-900/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              The Artisan Curator
            </div>
            <h3 className="text-5xl font-bold text-white tracking-tight leading-none mb-4">
              Local <span className="text-amber-500 italic">Treasures</span>
            </h3>
            <p className="text-slate-500 font-medium text-lg leading-relaxed">
              Hand-picked collectibles and world-famous artifacts that define the heritage of your destination.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {items.map((item, idx) => (
            <div key={idx} className="group relative bg-slate-950 p-12 rounded-[3.5rem] border border-white/5 hover:border-amber-500/30 transition-all duration-700 hover:-translate-y-2 flex flex-col gap-8 overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-[5rem] translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-700"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-5 mb-8">
                   <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all duration-500">
                     <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                   </div>
                   <div>
                     <div className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500 mb-1">{item.category}</div>
                     <h4 className="text-3xl font-bold text-white">{item.name}</h4>
                   </div>
                </div>

                {/* Prominent Heritage Section */}
                <div className="mb-8 p-6 bg-amber-500/5 border border-amber-500/10 rounded-[2rem] flex items-start gap-4 group-hover:border-amber-500/20 transition-all">
                  <svg className="w-5 h-5 text-amber-500 shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <div>
                    <div className="text-[9px] font-black uppercase text-amber-500/60 tracking-[0.2em] mb-1">Renown Heritage</div>
                    <p className="text-amber-200/90 font-bold text-sm leading-relaxed">{item.whyFamous}</p>
                  </div>
                </div>
                
                <p className="text-slate-400 text-lg leading-relaxed mb-10 font-light">{item.description}</p>
                
                <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5">
                  <div className="text-[9px] font-black uppercase text-slate-500 tracking-widest mb-3">Expert Insight</div>
                  <p className="text-slate-300 font-medium leading-relaxed italic">"{item.localTip}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
