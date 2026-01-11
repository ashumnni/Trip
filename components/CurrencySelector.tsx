
import React from 'react';
import { CurrencyCode, SUPPORTED_CURRENCIES } from '../types';

interface CurrencySelectorProps {
  selectedCurrency: CurrencyCode;
  onChange: (code: CurrencyCode) => void;
  isConverting: boolean;
}

export const CurrencySelector: React.FC<CurrencySelectorProps> = ({ 
  selectedCurrency, 
  onChange, 
  isConverting 
}) => {
  return (
    <div className="relative group">
      <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full border border-slate-200 hover:border-blue-300 transition-all cursor-pointer">
        <span className="text-xs font-black text-slate-500 uppercase tracking-widest">
          {isConverting ? (
            <div className="w-3 h-3 border-2 border-slate-300 border-t-blue-500 rounded-full animate-spin"></div>
          ) : selectedCurrency}
        </span>
        <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      
      <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[60] py-2">
        <div className="px-4 py-2 border-b border-slate-50 mb-1">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Currency</span>
        </div>
        <div className="max-h-64 overflow-y-auto custom-scrollbar">
          {SUPPORTED_CURRENCIES.map((currency) => (
            <button
              key={currency.code}
              onClick={() => onChange(currency.code)}
              className={`w-full text-left px-4 py-2 text-sm font-bold flex items-center justify-between transition-colors ${
                selectedCurrency === currency.code 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span>{currency.label}</span>
              <span className="text-[10px] font-black opacity-40">{currency.code}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
