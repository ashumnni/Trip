
import React from 'react';
import { TravelPlan } from '../types';

interface ItineraryMapProps {
  plan: TravelPlan;
}

export const ItineraryMap: React.FC<ItineraryMapProps> = ({ plan }) => {
  // Extract unique locations from all activities
  const locations = plan.itinerary.flatMap(day => 
    day.activities.map(act => ({
      name: act.location,
      type: act.type,
      day: day.day
    }))
  ).filter((loc, index, self) => 
    index === self.findIndex((t) => t.name === loc.name)
  ).slice(0, 8); // Limit to 8 markers for aesthetic balance

  return (
    <div className="mb-16 relative">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-3xl font-bold text-slate-900 tracking-tight">Expedition Radar</h3>
          <p className="text-slate-500 font-medium text-sm">Visualizing your path through {plan.destination}</p>
        </div>
        <div className="flex gap-4">
           <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></div>
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Tracking</span>
           </div>
        </div>
      </div>

      <div className="relative h-[400px] w-full rounded-[3rem] bg-slate-900 overflow-hidden shadow-2xl border border-slate-800">
        {/* Stylized Map Grid Background */}
        <div className="absolute inset-0 opacity-20" style={{ 
          backgroundImage: `radial-gradient(#3b82f6 0.5px, transparent 0.5px)`, 
          backgroundSize: '24px 24px' 
        }}></div>
        
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full"></div>

        {/* Legend */}
        <div className="absolute bottom-8 left-8 z-20 flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Destination Node</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-white/20"></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Exploration Route</span>
          </div>
        </div>

        {/* Animated Markers */}
        <div className="absolute inset-0 p-12">
          {locations.map((loc, i) => {
            // Deterministic random-looking positions
            const left = 15 + (i * 12345 % 70);
            const top = 15 + (i * 54321 % 70);
            const delay = i * 0.2;

            return (
              <div 
                key={i}
                className="absolute group cursor-pointer"
                style={{ 
                  left: `${left}%`, 
                  top: `${top}%`,
                  animation: `marker-float 3s ease-in-out infinite alternate`,
                  animationDelay: `${delay}s`
                }}
              >
                {/* Ping Animation */}
                <div className="absolute -inset-4 rounded-full bg-blue-500/20 animate-ping opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                {/* Marker Body */}
                <div className="relative flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-blue-600 border-2 border-white shadow-[0_0_15px_rgba(59,130,246,0.8)] z-10 transition-transform group-hover:scale-125"></div>
                  
                  {/* Label */}
                  <div className="px-4 py-2 bg-slate-800/90 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-xl transform transition-all translate-y-2 opacity-80 group-hover:opacity-100 group-hover:translate-y-0 group-hover:bg-blue-600 group-hover:border-blue-500">
                    <div className="text-[9px] font-black text-blue-400 group-hover:text-white/80 uppercase tracking-widest mb-0.5">Day {loc.day}</div>
                    <div className="text-xs font-bold text-white whitespace-nowrap">{loc.name}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes marker-float {
          from { transform: translateY(0px); }
          to { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
};
