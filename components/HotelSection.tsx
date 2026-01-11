
import React from 'react';
import { Hotel, CurrencyCode, SUPPORTED_CURRENCIES } from '../types';

interface HotelSectionProps {
  hotels: Hotel[];
  isLoading: boolean;
  selectedCurrency: CurrencyCode;
  exchangeRate: number;
}

export const HotelSection: React.FC<HotelSectionProps> = ({ 
  hotels, isLoading, selectedCurrency, exchangeRate 
}) => {
  const currencySymbol = SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency)?.symbol || '$';

  const formatPrice = (usd: number) => {
    return `${currencySymbol}${Math.round(usd * exchangeRate).toLocaleString()}`;
  };

  if (isLoading) {
    return (
      <div className="py-24 border-t border-white/5">
        <h3 className="text-3xl font-bold mb-12 text-white">Scouting Accommodations...</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map(i => <div key={i} className="animate-pulse bg-white/5 rounded-[3rem] h-80"></div>)}
        </div>
      </div>
    );
  }

  if (hotels.length === 0) return null;

  return (
    <div className="py-24 border-t border-white/5">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <h3 className="text-5xl font-bold text-white tracking-tight">Luxury <span className="text-blue-500">Sanctuaries</span></h3>
          <p className="text-slate-500 mt-2 text-lg">Vetted stays with elite amenities.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {hotels.map((hotel, idx) => (
          <div key={idx} className="bg-slate-900 border border-white/5 rounded-[3.5rem] p-10 flex flex-col justify-between hover:border-blue-500/50 transition-all group">
            <div>
              <div className="flex justify-between items-start mb-6">
                 <div className="flex gap-1 text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className={`w-3.5 h-3.5 ${i < hotel.rating ? 'fill-current' : 'opacity-20'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    ))}
                 </div>
                 <div className="text-right">
                   <div className="text-lg font-black text-white">{formatPrice(hotel.priceMinUSD)}</div>
                   <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Starting Nightly</div>
                 </div>
              </div>
              <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-500 transition-colors leading-tight">{hotel.name}</h4>
              <p className="text-slate-400 text-sm mb-8 line-clamp-3 font-light leading-relaxed">{hotel.description}</p>
              <div className="flex flex-wrap gap-2 mb-10">
                {hotel.amenities.slice(0, 3).map((a, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-black uppercase text-slate-400 tracking-widest">{a}</span>
                ))}
              </div>
            </div>
            <a href={hotel.bookingUrl} target="_blank" className="block w-full text-center py-4 bg-white text-slate-950 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-xl">
              Check Availability
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
