
import React, { useState, useEffect } from 'react';
import { TravelPlan, Hotel, Flight, CurrencyCode, SUPPORTED_CURRENCIES } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: TravelPlan | null;
  hotels: Hotel[];
  flights: Flight[];
  selectedCurrency: CurrencyCode;
  exchangeRate: number;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  plan,
  hotels,
  flights,
  selectedCurrency,
  exchangeRate
}) => {
  const [step, setStep] = useState<'summary' | 'processing' | 'success'>('summary');
  const [selectedFlightIndex, setSelectedFlightIndex] = useState(0);
  const [selectedHotelIndex, setSelectedHotelIndex] = useState(0);

  // Reset indices when modal opens or lists change
  useEffect(() => {
    if (isOpen) {
      setSelectedFlightIndex(0);
      setSelectedHotelIndex(0);
      setStep('summary');
    }
  }, [isOpen, flights.length, hotels.length]);
  
  if (!isOpen || !plan) return null;

  const selectedFlight = flights[selectedFlightIndex];
  const selectedHotel = hotels[selectedHotelIndex];

  const formatPrice = (usdAmount: number) => {
    const converted = usdAmount * (exchangeRate || 1.0);
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: selectedCurrency,
      maximumFractionDigits: 0,
    }).format(converted);
  };

  const hotelPrice = selectedHotel ? (selectedHotel.priceMinUSD + selectedHotel.priceMaxUSD) / 2 : 0;
  const flightPrice = selectedFlight ? selectedFlight.priceUSD : 0;
  const totalUSD = hotelPrice + flightPrice;

  const handleConfirm = () => {
    setStep('processing');
    // Simulate a secure booking process
    setTimeout(() => {
      setStep('success');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-md transition-opacity" onClick={onClose}></div>
      
      <div className="relative w-full max-w-2xl bg-white rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 flex flex-col max-h-[90vh]">
        {step === 'summary' && (
          <>
            <div className="p-8 md:p-12 pb-6 border-b border-slate-50">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Finalize Expedition</h2>
                  <p className="text-slate-500 font-medium">Customize and confirm your booking details</p>
                </div>
                <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-2xl transition-all group">
                  <svg className="w-6 h-6 text-slate-400 group-hover:text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>

            <div className="flex-grow overflow-y-auto p-8 md:p-12 pt-6 space-y-10 custom-scrollbar">
              {/* Trip Context */}
              <div className="flex items-center gap-6 p-6 bg-blue-50/50 rounded-[2rem] border border-blue-100/50">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-1">Target Destination</div>
                  <div className="text-xl font-bold text-slate-900">{plan.destination}</div>
                </div>
              </div>

              {/* Flight Selection */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Select Flight Path</h4>
                  <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-md font-bold uppercase">{flights.length} options</span>
                </div>
                <div className="space-y-3">
                  {flights.map((f, i) => (
                    <button 
                      key={i} 
                      onClick={() => setSelectedFlightIndex(i)}
                      className={`w-full text-left p-5 rounded-3xl border-2 transition-all flex justify-between items-center group ${
                        selectedFlightIndex === i ? 'border-blue-600 bg-blue-50/20 shadow-lg shadow-blue-600/5' : 'border-slate-100 hover:border-slate-200 bg-white'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-slate-900">{f.airline}</div>
                        <div className="text-xs text-slate-500">{f.duration} • {f.stops}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-black text-slate-900 tracking-tighter">{formatPrice(f.priceUSD)}</div>
                        {selectedFlightIndex === i && <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Selected</div>}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Hotel Selection */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Choose Sanctuary</h4>
                  <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-md font-bold uppercase">{hotels.length} options</span>
                </div>
                <div className="space-y-3">
                  {hotels.map((h, i) => (
                    <button 
                      key={i} 
                      onClick={() => setSelectedHotelIndex(i)}
                      className={`w-full text-left p-5 rounded-3xl border-2 transition-all flex justify-between items-center group ${
                        selectedHotelIndex === i ? 'border-blue-600 bg-blue-50/20 shadow-lg shadow-blue-600/5' : 'border-slate-100 hover:border-slate-200 bg-white'
                      }`}
                    >
                      <div className="max-w-[70%]">
                        <div className="font-bold text-slate-900 truncate">{h.name}</div>
                        <div className="text-xs text-slate-500 truncate">{h.amenities.slice(0, 2).join(' • ')}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-black text-slate-900 tracking-tighter">{formatPrice((h.priceMinUSD + h.priceMaxUSD) / 2)}</div>
                        {selectedHotelIndex === i && <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest text-right">Selected</div>}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 pt-6 bg-slate-50 border-t border-slate-100">
              <div className="flex items-center justify-between p-8 bg-slate-900 rounded-[2.5rem] text-white shadow-2xl shadow-slate-900/20">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Expedition Cost</div>
                  <div className="text-3xl font-black tracking-tighter">{formatPrice(totalUSD)}</div>
                </div>
                <button 
                  onClick={handleConfirm}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-xl shadow-blue-600/20"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          </>
        )}

        {step === 'processing' && (
          <div className="p-24 text-center">
            <div className="relative w-28 h-28 mx-auto mb-12">
              <div className="absolute inset-0 border-8 border-slate-100 rounded-full"></div>
              <div className="absolute inset-0 border-8 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <svg className="w-10 h-10 text-blue-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Encrypting Details</h2>
            <p className="text-slate-500 font-medium">Validating availability with {selectedFlight?.airline} and global travel registries...</p>
          </div>
        )}

        {step === 'success' && (
          <div className="p-12 md:p-20 text-center flex flex-col items-center">
            <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-10 animate-bounce shadow-lg shadow-emerald-500/10">
              <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tighter uppercase">Expedition Confirmed</h2>
            <p className="text-slate-500 mb-12 max-w-sm font-medium leading-relaxed">
              Your flight with <span className="text-blue-600 font-bold">{selectedFlight?.airline}</span> and stay at <span className="text-blue-600 font-bold">{selectedHotel?.name}</span> are now reserved. 
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-12">
              <a 
                href={selectedFlight?.bookingUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-between p-6 bg-slate-900 text-white rounded-[2rem] hover:bg-slate-800 transition-all group"
              >
                <div className="text-left">
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Flight Portal</div>
                  <div className="font-bold truncate">{selectedFlight?.airline}</div>
                </div>
                <svg className="w-5 h-5 text-blue-400 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
              <a 
                href={selectedHotel?.bookingUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-between p-6 bg-white border-2 border-slate-100 rounded-[2rem] hover:border-blue-600 transition-all group"
              >
                <div className="text-left">
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Hotel Voucher</div>
                  <div className="font-bold text-slate-900 truncate">{selectedHotel?.name.slice(0, 15)}...</div>
                </div>
                <svg className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
            </div>

            <button 
              onClick={onClose}
              className="bg-blue-600 text-white px-16 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95"
            >
              Complete Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
