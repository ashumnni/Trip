
import React from 'react';
import { WeatherInfo } from '../types';

interface WeatherSectionProps {
  weather: WeatherInfo | null;
  isLoading: boolean;
}

const WeatherIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'sunny':
      return <svg className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" /></svg>;
    case 'rainy':
      return <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>;
    case 'cloudy':
      return <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>;
    default:
      return <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3" /></svg>;
  }
};

export const WeatherSection: React.FC<WeatherSectionProps> = ({ weather, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 animate-pulse">
        <div className="h-6 bg-slate-100 rounded w-1/3 mb-6"></div>
        <div className="flex gap-4">
          <div className="h-20 bg-slate-50 rounded-2xl flex-1"></div>
          <div className="h-20 bg-slate-50 rounded-2xl flex-1"></div>
        </div>
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
      <h3 className="text-xl font-bold mb-6 text-slate-900 flex items-center gap-2">
        <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
        Weather Forecast
      </h3>
      
      <div className="flex items-center gap-6 mb-8 p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50">
        <div className="text-4xl font-black text-blue-600">{weather.currentTemp}</div>
        <div>
          <div className="font-bold text-slate-900">{weather.currentCondition}</div>
          <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Currently</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {weather.forecast.map((day, i) => (
          <div key={i} className="flex flex-col items-center p-3 rounded-2xl bg-slate-50 border border-slate-100 text-center">
            <span className="text-[10px] font-black uppercase text-slate-400 mb-2">{day.day}</span>
            <WeatherIcon type={day.type} />
            <span className="text-sm font-bold text-slate-900 mt-2">{day.temp}</span>
            <span className="text-[9px] text-slate-500 font-medium leading-tight mt-1">{day.condition}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
