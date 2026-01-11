
export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  imageUrl: string;
  rating: number;
  tags: string[];
}

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'AUD' | 'CAD' | 'CHF' | 'CNY' | 'INR';

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  label: string;
}

export const SUPPORTED_CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', label: 'US Dollar' },
  { code: 'EUR', symbol: '€', label: 'Euro' },
  { code: 'GBP', symbol: '£', label: 'British Pound' },
  { code: 'JPY', symbol: '¥', label: 'Japanese Yen' },
  { code: 'AUD', symbol: 'A$', label: 'Australian Dollar' },
  { code: 'CAD', symbol: 'C$', label: 'Canadian Dollar' },
  { code: 'CHF', symbol: 'CHF', label: 'Swiss Franc' },
  { code: 'CNY', symbol: '¥', label: 'Chinese Yuan' },
  { code: 'INR', symbol: '₹', label: 'Indian Rupee' },
];

export interface Flight {
  airline: string;
  duration: string;
  priceUSD: number;
  stops: string;
  bookingUrl: string;
}

export interface Hotel {
  name: string;
  priceMinUSD: number;
  priceMaxUSD: number;
  rating: number;
  description: string;
  bookingUrl: string;
  amenities: string[];
}

export interface WeatherDay {
  day: string;
  temp: string;
  condition: string;
  type: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy';
}

export interface WeatherInfo {
  currentTemp: string;
  currentCondition: string;
  forecast: WeatherDay[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: {
    time: string;
    location: string;
    description: string;
    type: 'food' | 'culture' | 'rest' | 'sightseeing';
    vibe: string;
  }[];
}

export interface LocalPhrase {
  phrase: string;
  translation: string;
  pronunciation: string;
}

export interface ShoppingItem {
  name: string;
  description: string;
  whyFamous: string;
  category: string;
  localTip: string;
}

export interface PackingItem {
  category: string;
  subItems: string[];
}

export interface TravelPlan {
  destination: string;
  duration: string;
  summary: string;
  itinerary: ItineraryDay[];
  tips: string[];
  packingList: PackingItem[];
  localPhrases: LocalPhrase[];
  shoppingItems: ShoppingItem[];
  logistics: {
    transportation: string[];
    safety: string[];
    health: string[];
  };
  budgetSummary: {
    logisticsPercent: number;
    experiencePercent: number;
    estimatedTotalUSD: number;
  };
  sources?: { title: string; uri: string }[];
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  PLANNING = 'PLANNING',
  ERROR = 'ERROR'
}
