
import React from 'react';
import { Flight, CurrencyCode, SUPPORTED_CURRENCIES } from '../types';

interface FlightSectionProps {
  flights: Flight[];
  isLoading: boolean;
  selectedCurrency: CurrencyCode;
  exchangeRate: number;
}

export const FlightSection: React.FC<FlightSectionProps> = ({ 
  flights, isLoading, selectedCurrency, exchangeRate 
}) => {
  const currencySymbol = SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency)?.symbol || '$';

  const formatPrice = (usd: number) => {
    return `${currencySymbol}${Math.round(usd * exchangeRate).toLocaleString()}`;
  };

  if (isLoading) return (
    <div className="py-24 border-t border-white/5 animate-pulse">
      <div className="h-10 bg-white/5 w-1/4 rounded-full mb-12"></div>
      <div className="space-y-4">
        {[1,2,3].map(i => <div key={i} className="h-20 bg-white/5 rounded-[2rem]"></div>)}
      </div>
    </div>
  );

  if (flights.length === 0) return null;

  return (
    <div className="py-24 border-t border-white/5">
       <div className="flex items-end justify-between mb-16">
         <h3 className="text-5xl font-bold text-white tracking-tight">Sky <span className="text-blue-500 italic">Routes</span></h3>
         <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Direct GDS Feed</span>
       </div>
       
       <div className="overflow-hidden rounded-[3.5rem] border border-white/5 bg-slate-900/50 backdrop-blur-3xl">
         <table className="w-full text-left">
           <thead>
             <tr className="bg-white/5">
               <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-slate-500">Carrier</th>
               <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-slate-500">Duration</th>
               <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-slate-500">Transit</th>
               <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-slate-500 text-right">Fare</th>
               <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-slate-500"></th>
             </tr>
           </thead>
           <tbody className="divide-y divide-white/5">
             {flights.map((f, i) => (
               <tr key={i} className="hover:bg-white/5 transition-colors group">
                 <td className="px-10 py-8">
                   <div className="flex items-center gap-5">
                     <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center font-black text-xs text-white border border-white/10">
                       {f.airline.slice(0,2).toUpperCase()}
                     </div>
                     <span className="text-lg font-bold text-white">{f.airline}</span>
                   </div>
                 </td>
                 <td className="px-10 py-8 text-slate-400 font-medium">{f.duration}</td>
                 <td className="px-10 py-8">
                   <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${f.stops.toLowerCase().includes('non') ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-orange-500/10 border-orange-500/20 text-orange-500'}`}>
                     {f.stops}
                   </span>
                 </td>
                 <td className="px-10 py-8 text-right font-black text-xl text-white tracking-tighter">
                   {formatPrice(f.priceUSD)}
                 </td>
                 <td className="px-10 py-8 text-right">
                   <a href={f.bookingUrl} target="_blank" className="inline-block px-8 py-3 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all active:scale-95 shadow-lg shadow-blue-500/20">
                     Select
                   </a>
                 </td>
               </tr>
             ))}
           </tbody>
         </table>
       </div>
    </div>
  );
};
