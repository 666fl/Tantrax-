import React, { createContext, useContext, useState, ReactNode } from 'react';

type Currency = 'INR' | 'USD';

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPrice: (priceInINR: number) => string;
  convertPrice: (priceInINR: number) => number;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const EXCHANGE_RATE = 83.5; // 1 USD = 83.5 INR

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrency] = useState<Currency>('INR');

  const convertPrice = (priceInINR: number) => {
    if (currency === 'INR') return priceInINR;
    return Math.round(priceInINR / EXCHANGE_RATE);
  };

  const formatPrice = (priceInINR: number) => {
    const converted = convertPrice(priceInINR);
    if (currency === 'INR') {
      return `₹${converted.toLocaleString('en-IN')}`;
    }
    return `$${converted.toLocaleString('en-US')}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice, convertPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
