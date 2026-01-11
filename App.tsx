
import React, { useState, useEffect, useCallback } from 'react';
import { Hero } from './components/Hero';
import { PlanDisplay } from './components/PlanDisplay';
import { FeaturedDestinations } from './components/FeaturedDestinations';
import { CurrencySelector } from './components/CurrencySelector';
import { BookingModal } from './components/BookingModal';
import { ShareModal } from './components/ShareModal';
import { getTravelItinerary, generateDreamDestinationImage, searchHotels, fetchWeatherInfo, fetchExchangeRate, searchFlights } from './services/geminiService';
import { AppState, TravelPlan, Hotel, WeatherInfo, CurrencyCode, Flight } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [currentPlan, setCurrentPlan] = useState<TravelPlan | null>(null);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [weather, setWeather] = useState<WeatherInfo | null>(null);
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const [isLoadingHotels, setIsLoadingHotels] = useState(false);
  const [isLoadingFlights, setIsLoadingFlights] = useState(false);
  const [isLoadingWeather, setIsLoadingWeather] = useState(false);
  const [isLoadingGallery, setIsLoadingGallery] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>('USD');
  const [exchangeRate, setExchangeRate] = useState<number>(1.0);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => console.log("Location access denied")
      );
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) {
      handleSearch(q);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  useEffect(() => {
    const updateRate = async () => {
      if (selectedCurrency === 'USD') {
        setExchangeRate(1.0);
        return;
      }
      setIsConverting(true);
      try {
        const rate = await fetchExchangeRate(selectedCurrency);
        setExchangeRate(rate);
      } catch (err) {
        console.error("Currency error", err);
      } finally {
        setIsConverting(false);
      }
    };
    updateRate();
  }, [selectedCurrency]);

  const handleSearch = useCallback(async (query: string) => {
    setState(AppState.LOADING);
    setError(null);
    setCurrentPlan(null);
    setHeroImage(null);
    setGalleryImages([]);
    setHotels([]);
    setFlights([]);
    setWeather(null);

    try {
      const plan = await getTravelItinerary(query, userLocation?.lat, userLocation?.lng);
      setCurrentPlan(plan);
      setState(AppState.PLANNING);

      setIsLoadingHotels(true);
      setIsLoadingFlights(true);
      setIsLoadingWeather(true);
      setIsLoadingGallery(true);
      
      const galleryPrompts = [
        `${plan.destination} skyline at golden hour`,
        `${plan.destination} unique local texture and details`,
        `${plan.destination} hidden alleyway or park`,
        `${plan.destination} famous landmark cinematically lit`
      ];

      // Parallel execution for dashboard data feeds
      Promise.all([
        generateDreamDestinationImage(plan.destination).then(img => setHeroImage(img)),
        searchHotels(plan.destination).then(h => {
          setHotels(h);
          setIsLoadingHotels(false);
        }),
        searchFlights(plan.destination, userLocation?.lat, userLocation?.lng).then(f => {
          setFlights(f);
          setIsLoadingFlights(false);
        }),
        fetchWeatherInfo(plan.destination).then(w => {
          setWeather(w);
          setIsLoadingWeather(false);
        }),
        Promise.all(galleryPrompts.map(p => generateDreamDestinationImage(p)))
          .then(imgs => {
            setGalleryImages(imgs.filter((img): img is string => img !== null));
            setIsLoadingGallery(false);
          })
      ]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "The AI architect encountered a neural error. Please re-initiate.");
      setState(AppState.ERROR);
    }
  }, [userLocation]);

  return (
    <div className="min-h-screen selection:bg-blue-600/30">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${state === AppState.PLANNING ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setState(AppState.IDLE)}>
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className={`font-black text-2xl tracking-tighter ${state === AppState.PLANNING ? 'text-white' : 'text-slate-900'}`}>WANDERWISE <span className="text-blue-600 font-medium">AI</span></span>
          </div>
          
          <div className="hidden md:flex gap-8 items-center">
            <CurrencySelector 
              selectedCurrency={selectedCurrency} 
              onChange={setSelectedCurrency} 
              isConverting={isConverting}
            />
            {state === AppState.PLANNING && (
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="bg-blue-600 text-white px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20 active:scale-95"
              >
                Launch Booking
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-0">
        {state === AppState.IDLE && (
          <div className="bg-slate-50 min-h-screen">
            <Hero onSearch={handleSearch} isLoading={false} />
            <FeaturedDestinations onSelect={handleSearch} />
          </div>
        )}

        {state === AppState.LOADING && (
          <div className="h-screen flex flex-col items-center justify-center bg-slate-950 text-white overflow-hidden relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full"></div>
            <div className="relative z-10 text-center">
              <div className="w-32 h-32 mb-10 mx-auto relative">
                <div className="absolute inset-0 border-8 border-white/5 rounded-full"></div>
                <div className="absolute inset-0 border-8 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-12 h-12 text-blue-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </div>
              </div>
              <h2 className="text-4xl font-black mb-3 tracking-tighter uppercase">Compiling Intelligence</h2>
              <p className="text-slate-500 font-medium tracking-wide">Syncing with global logistics, hotel registries, and climate data...</p>
            </div>
          </div>
        )}

        {state === AppState.PLANNING && currentPlan && (
          <PlanDisplay 
            plan={currentPlan} 
            heroImage={heroImage} 
            galleryImages={galleryImages}
            isLoadingGallery={isLoadingGallery}
            hotels={hotels} 
            isLoadingHotels={isLoadingHotels}
            flights={flights}
            isLoadingFlights={isLoadingFlights}
            weather={weather}
            isLoadingWeather={isLoadingWeather}
            selectedCurrency={selectedCurrency}
            exchangeRate={exchangeRate}
            onShare={() => setIsShareOpen(true)}
            onBook={() => setIsBookingOpen(true)}
          />
        )}

        {state === AppState.ERROR && (
          <div className="h-screen flex flex-col items-center justify-center bg-slate-950 text-white px-6 text-center">
            <div className="w-24 h-24 bg-red-500/10 text-red-500 rounded-3xl flex items-center justify-center mb-8 rotate-3 border border-red-500/20 shadow-2xl">
              <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-4xl font-black mb-4 tracking-tighter uppercase">Neural Disconnect</h2>
            <p className="text-slate-500 mb-10 max-w-md font-medium">{error}</p>
            <button 
              onClick={() => setState(AppState.IDLE)}
              className="bg-blue-600 text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-blue-500 transition-all shadow-2xl shadow-blue-600/20 active:scale-95"
            >
              Re-Initiate Protocol
            </button>
          </div>
        )}
      </main>

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)}
        plan={currentPlan}
        hotels={hotels}
        flights={flights}
        selectedCurrency={selectedCurrency}
        exchangeRate={exchangeRate}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        plan={currentPlan}
      />

      <footer className={`${state === AppState.PLANNING ? 'bg-slate-950 text-slate-500 border-t border-white/5' : 'bg-slate-900 text-white'} py-24 transition-colors duration-500`}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="font-black text-3xl tracking-tighter uppercase text-white">WANDERWISE</span>
            </div>
            <p className="max-w-md text-lg leading-relaxed mb-10 font-light">
              Beyond planning. Beyond search. Pure exploration intelligence designed for the modern nomadic elite.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8">Intelligence</h4>
            <ul className="space-y-4 font-bold text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Neural Hub</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Safety Indices</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Real-Time Routing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8">Network</h4>
            <ul className="space-y-4 font-bold text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Protocol Access</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Shield</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Direct GDS Feed</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
