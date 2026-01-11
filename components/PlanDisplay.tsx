
import React, { useState, useMemo } from 'react';
import { TravelPlan, Hotel, WeatherInfo, CurrencyCode, Flight, SUPPORTED_CURRENCIES } from '../types';
import { HotelSection } from './HotelSection';
import { WeatherSection } from './WeatherSection';
import { FlightSection } from './FlightSection';
import { ItineraryMap } from './ItineraryMap';
import { ShoppingSection } from './ShoppingSection';
import { AIAssistant } from './AIAssistant';

interface PlanDisplayProps {
  plan: TravelPlan;
  heroImage: string | null;
  galleryImages: string[];
  isLoadingGallery: boolean;
  hotels: Hotel[];
  isLoadingHotels: boolean;
  flights: Flight[];
  isLoadingFlights: boolean;
  weather: WeatherInfo | null;
  isLoadingWeather: boolean;
  selectedCurrency: CurrencyCode;
  exchangeRate: number;
  onShare: () => void;
  onBook: () => void;
}

const ActivityIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'food': return <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
    case 'sightseeing': return <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
    case 'culture': return <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a9.015 9.015 0 018.716 6.747M12 3a9.015 9.015 0 00-8.716 6.747" /></svg>;
    default: return <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01" /></svg>;
  }
};

export const PlanDisplay: React.FC<PlanDisplayProps> = ({ 
  plan, heroImage, galleryImages, isLoadingGallery, 
  hotels, isLoadingHotels, flights, isLoadingFlights, 
  weather, isLoadingWeather, selectedCurrency, exchangeRate, 
  onShare, onBook 
}) => {
  const [packedItems, setPackedItems] = useState<string[]>([]);
  const [activeDay, setActiveDay] = useState(1);
  const currencySymbol = SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency)?.symbol || '$';

  const togglePacked = (item: string) => {
    setPackedItems(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  const totalPackedCount = plan.packingList.reduce((acc, curr) => acc + curr.subItems.length, 0);

  const allExperiences = useMemo(() => {
    return plan.itinerary.flatMap(day => 
      day.activities.map(activity => ({
        ...activity,
        day: day.day
      }))
    );
  }, [plan.itinerary]);

  return (
    <div className="bg-slate-950 text-slate-200 min-h-screen selection:bg-blue-500/30">
      {/* Floating AI Assistant */}
      <AIAssistant destination={plan.destination} />

      {/* Expedition Mission Control Header */}
      <div className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full -translate-y-1/2"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Active Command: {plan.duration} Expedition
              </div>
              <h1 className="text-7xl md:text-[8rem] font-bold text-white mb-6 leading-[0.85] tracking-tighter">
                {plan.destination}
              </h1>
              <p className="text-2xl text-slate-400 font-light leading-relaxed max-w-2xl mb-12">
                {plan.summary}
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button onClick={onBook} className="px-10 py-5 bg-blue-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-blue-500 transition-all shadow-2xl shadow-blue-600/20 active:scale-95">
                  Launch Booking
                </button>
                <button onClick={onShare} className="px-8 py-5 bg-white/5 border border-white/10 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-3">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8.684 13.342a3 3 0 110-2.684l6.632-3.316m-6.632 6l6.632 3.316" /></svg>
                  Share Intel
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-end">
              <div className="bg-slate-900/40 backdrop-blur-3xl border border-white/5 p-8 rounded-[3rem] shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Financial Logistics</h3>
                  <div className="flex gap-1">
                    <div className="w-1 h-1 rounded-full bg-blue-500"></div>
                    <div className="w-1 h-1 rounded-full bg-blue-500 opacity-50"></div>
                    <div className="w-1 h-1 rounded-full bg-blue-500 opacity-20"></div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-2">
                      <span className="text-slate-400">Fixed Logistics</span>
                      <span className="text-white">{plan.budgetSummary.logisticsPercent}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: `${plan.budgetSummary.logisticsPercent}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-2">
                      <span className="text-slate-400">Curated Experiences</span>
                      <span className="text-white">{plan.budgetSummary.experiencePercent}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500" style={{ width: `${plan.budgetSummary.experiencePercent}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-end">
                  <div>
                    <div className="text-[9px] font-black uppercase text-slate-500 tracking-widest mb-1">Est. Mission Cost</div>
                    <div className="text-3xl font-black text-white tracking-tighter">
                      {currencySymbol}{Math.round(plan.budgetSummary.estimatedTotalUSD * exchangeRate).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-[10px] font-black text-slate-600">{selectedCurrency}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-24">
        
        {/* Left Column: Command Hub Sidebar */}
        <div className="lg:col-span-4 space-y-12">
          {/* Main Visual Node */}
          <div className="rounded-[4rem] overflow-hidden shadow-2xl aspect-[4/5] bg-slate-900 border-[16px] border-slate-900 ring-1 ring-white/10 relative group">
            {heroImage ? (
              <img src={heroImage} alt={plan.destination} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-800 animate-pulse">
                <span className="text-xs font-black uppercase tracking-widest text-slate-600">Imaging Destination...</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
          </div>

          <WeatherSection weather={weather} isLoading={isLoadingWeather} />

          {/* Logistics & Safety Widget */}
          <div className="bg-slate-900/50 p-10 rounded-[3rem] border border-white/5 backdrop-blur-xl">
             <h3 className="text-sm font-black uppercase tracking-[0.2em] text-blue-400 mb-8 flex items-center gap-3">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
               Protocol & Logistics
             </h3>
             <div className="space-y-8">
               <div className="space-y-4">
                 <div className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Ground Transport</div>
                 {plan.logistics.transportation.map((t, i) => (
                   <div key={i} className="flex gap-4 items-start group">
                     <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                     <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-200 transition-colors">{t}</p>
                   </div>
                 ))}
               </div>
               <div className="space-y-4 pt-4 border-t border-white/5">
                 <div className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Safety Indices</div>
                 {plan.logistics.safety.concat(plan.logistics.health).map((s, i) => (
                   <div key={i} className="flex gap-4 items-start group">
                     <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                     <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-200 transition-colors">{s}</p>
                   </div>
                 ))}
               </div>
             </div>
          </div>

          {/* Local Phrasebook Module */}
          <div className="bg-white/5 p-10 rounded-[3rem] border border-white/5">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-indigo-400 mb-8">Linguistic Intel</h3>
            <div className="space-y-6">
              {plan.localPhrases.map((lp, i) => (
                <div key={i} className="group pb-4 border-b border-white/5 last:border-0">
                  <div className="text-2xl font-bold text-white mb-1">{lp.phrase}</div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-medium">{lp.translation}</span>
                    <span className="text-slate-600 italic uppercase tracking-widest text-[9px]">{lp.pronunciation}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Itinerary Timeline */}
        <div className="lg:col-span-8 space-y-20">
          <ItineraryMap plan={plan} />

          {/* Essential Experiences Quick Access */}
          <div className="mb-24 py-16 border-y border-white/5">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <h3 className="text-4xl font-bold text-white tracking-tight">Essential <span className="text-blue-500 italic">Experiences</span></h3>
                <p className="text-slate-500 font-medium text-lg mt-2">A curated intelligence overview of your journey.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {allExperiences.slice(0, 4).map((activity, idx) => (
                <div key={idx} className="group bg-white/5 p-8 rounded-[2.5rem] border border-white/5 shadow-sm hover:shadow-xl transition-all flex gap-6 items-start">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                    activity.type === 'food' ? 'bg-orange-500/10 text-orange-500' :
                    activity.type === 'sightseeing' ? 'bg-emerald-500/10 text-emerald-500' :
                    activity.type === 'culture' ? 'bg-purple-500/10 text-purple-500' :
                    'bg-blue-500/10 text-blue-500'
                  }`}>
                    <ActivityIcon type={activity.type} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Day {activity.day}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-blue-500">{activity.type}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                      <span className="text-[9px] font-bold text-slate-600 italic group-hover:text-blue-400 transition-colors uppercase tracking-widest">#{activity.vibe}</span>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2 leading-snug group-hover:text-blue-500 transition-colors">{activity.location}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Day Selector */}
          <div className="flex gap-4 p-2 bg-white/5 rounded-[2.5rem] border border-white/5 overflow-x-auto no-scrollbar">
            {plan.itinerary.map(day => (
              <button 
                key={day.day}
                onClick={() => setActiveDay(day.day)}
                className={`px-8 py-4 rounded-[1.8rem] text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeDay === day.day ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'text-slate-500 hover:text-slate-200'
                }`}
              >
                Day {day.day}
              </button>
            ))}
          </div>

          {/* Timeline View */}
          <div className="relative">
             <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-slate-800 to-transparent"></div>
             
             {plan.itinerary.filter(d => d.day === activeDay).map((day) => (
               <div key={day.day} className="space-y-16 animate-in slide-in-from-right-8 duration-500">
                 <div className="pl-24 relative">
                    <div className="absolute left-0 top-0 w-16 h-16 rounded-[1.5rem] bg-blue-600/20 border border-blue-500/30 flex items-center justify-center shadow-2xl">
                      <span className="text-xl font-black text-blue-400">{day.day}</span>
                    </div>
                    <h2 className="text-5xl font-bold text-white tracking-tight">{day.title}</h2>
                    <div className="h-0.5 w-24 bg-blue-600 mt-6 rounded-full"></div>
                 </div>

                 <div className="space-y-10 pl-24">
                   {day.activities.map((act, idx) => (
                     <div key={idx} className="group bg-slate-900/40 backdrop-blur-md p-10 rounded-[3rem] border border-white/5 hover:border-white/15 transition-all hover:-translate-y-1 shadow-2xl relative">
                       <div className="absolute -left-[64px] top-12 w-8 h-8 rounded-full border-4 border-slate-950 bg-slate-800 group-hover:bg-blue-600 transition-colors z-10"></div>
                       
                       <div className="flex flex-col md:flex-row md:justify-between items-start gap-6 mb-8">
                         <div className="flex items-center gap-4">
                           <span className="text-[10px] font-black text-blue-500 bg-blue-500/10 px-4 py-1.5 rounded-full uppercase tracking-widest">{act.time}</span>
                           <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-md ${
                             act.type === 'food' ? 'text-orange-400 bg-orange-400/5' :
                             act.type === 'sightseeing' ? 'text-emerald-400 bg-emerald-400/5' :
                             'text-indigo-400 bg-indigo-400/5'
                           }`}>{act.type}</span>
                         </div>
                         <div className="px-4 py-1.5 bg-white/5 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-500 italic">
                           // {act.vibe}
                         </div>
                       </div>
                       
                       <h4 className="text-3xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">{act.location}</h4>
                       <p className="text-slate-400 text-lg leading-relaxed font-light">{act.description}</p>
                     </div>
                   ))}
                 </div>
               </div>
             ))}
          </div>

          {/* Visual Journal Grid */}
          <div className="pt-24 border-t border-white/5">
             <div className="flex justify-between items-end mb-12">
               <div>
                 <h3 className="text-4xl font-bold text-white tracking-tight">Latent <span className="text-blue-500">Visions</span></h3>
                 <p className="text-slate-500 mt-2 font-medium">AI-reconstructed glimpses of your itinerary</p>
               </div>
               <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">Neural Projection</span>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {isLoadingGallery ? (
                 [1,2,3,4].map(i => <div key={i} className="aspect-square rounded-[2.5rem] bg-white/5 animate-pulse"></div>)
               ) : (
                 galleryImages.map((img, i) => (
                   <div key={i} className={`relative overflow-hidden rounded-[2.5rem] border border-white/10 group cursor-crosshair ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                     <img src={img} className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
                     <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-all"></div>
                   </div>
                 ))
               )}
             </div>
          </div>
        </div>
      </div>

      <ShoppingSection items={plan.shoppingItems} />

      {/* Insider Buying Tips Section */}
      <div className="py-24 bg-slate-950 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h3 className="text-4xl font-bold text-white tracking-tight mb-4">
              Insider <span className="text-blue-500">Buying Tips</span>
            </h3>
            <p className="text-slate-500 text-lg font-medium">Procurement protocols and negotiation strategies for {plan.destination}.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plan.tips.map((tip, idx) => (
              <div key={idx} className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-blue-500/30 transition-all group shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-slate-300 font-medium leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-24 pb-24">
        <FlightSection flights={flights} isLoading={isLoadingFlights} selectedCurrency={selectedCurrency} exchangeRate={exchangeRate} />
        <HotelSection hotels={hotels} isLoading={isLoadingHotels} selectedCurrency={selectedCurrency} exchangeRate={exchangeRate} />
      </div>
    </div>
  );
};
