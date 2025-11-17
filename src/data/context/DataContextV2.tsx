"use client";

import React, { createContext, useContext, useMemo } from 'react';
import type { DataAdapterV2 } from '../adapters/DataAdapterV2';
import { LocalDataAdapterV2 } from '../adapters/local/LocalDataAdapterV2';
import { ApiDataAdapter } from '../adapters/api/ApiDataAdapter';

// Environment variables - access at module level
const VITE_DATA_SOURCE = import.meta.env?.VITE_DATA_SOURCE;
const VITE_API_URL = import.meta.env?.VITE_API_URL;
const VITE_API_KEY = import.meta.env?.VITE_API_KEY;

// Environment-based configuration
const getDataSource = (): 'local' | 'api' => {
  // Check environment variable (defaults to 'local' for development)
  if (typeof window !== 'undefined') {
    // Client-side: check for runtime env vars or localStorage override
    const stored = localStorage.getItem('EZSA_DATA_SOURCE');
    if (stored === 'api' || stored === 'local') return stored;
  }
  
  // Check Vite environment variables
  if (VITE_DATA_SOURCE === 'api') return 'api';
  
  // Fallback for Next.js or other environments
  if (typeof process !== 'undefined' && process.env) {
    const envVar = process.env.NEXT_PUBLIC_DATA_SOURCE || process.env.VITE_DATA_SOURCE;
    if (envVar === 'api') return 'api';
  }
  
  return 'local'; // Default fallback
};

const getApiConfig = () => {
  let apiUrl = 'http://localhost:3001/api';
  let apiKey: string | undefined;
  
  // Use Vite env vars
  if (VITE_API_URL) apiUrl = VITE_API_URL;
  if (VITE_API_KEY) apiKey = VITE_API_KEY;
  
  // Fallback to process.env (Next.js or Node)
  if (typeof process !== 'undefined' && process.env) {
    apiUrl = process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || apiUrl;
    apiKey = process.env.NEXT_PUBLIC_API_KEY || process.env.VITE_API_KEY || apiKey;
  }
  
  return {
    apiUrl,
    apiKey,
    cacheEnabled: true,
    cacheTTL: 5 * 60 * 1000 // 5 minutes
  };
};

// Create adapter factory
const createAdapter = (): DataAdapterV2 => {
  const dataSource = getDataSource();
  
  console.log(`🔧 [DataProvider] Using data source: ${dataSource}`);
  
  switch (dataSource) {
    case 'api':
      return new ApiDataAdapter(getApiConfig());
    case 'local':
    default:
      return new LocalDataAdapterV2();
  }
};

// Context
const DataContextV2 = createContext<DataAdapterV2 | null>(null);

// Provider component
interface DataProviderV2Props {
  children: React.ReactNode;
  adapter?: DataAdapterV2; // Allow injecting custom adapter for testing
}

export function DataProviderV2({ children, adapter }: DataProviderV2Props) {
  const contextAdapter = useMemo(() => {
    return adapter || createAdapter();
  }, [adapter]);

  return (
    <DataContextV2.Provider value={contextAdapter}>
      {children}
    </DataContextV2.Provider>
  );
}

// Hook
export function useDataV2(): DataAdapterV2 {
  const context = useContext(DataContextV2);
  if (!context) {
    throw new Error('useDataV2 must be used within a DataProviderV2');
  }
  return context;
}

// Utility to switch data source at runtime (useful for admin panel)
export const switchDataSource = (source: 'local' | 'api') => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('EZSA_DATA_SOURCE', source);
    window.location.reload(); // Reload to use new adapter
  }
};

// Utility to get current data source
export const getCurrentDataSource = (): 'local' | 'api' => {
  return getDataSource();
};

// Debug utilities
export const debugDataContext = () => {
  if (typeof window !== 'undefined') {
    console.log('🔍 [DataContext Debug]');
    console.log('- Current source:', getCurrentDataSource());
    
    // Vite environment variables
    console.log('- Vite environment vars:');
    console.log('  - VITE_DATA_SOURCE:', VITE_DATA_SOURCE);
    console.log('  - VITE_API_URL:', VITE_API_URL);
    console.log('  - VITE_API_KEY:', VITE_API_KEY ? '***' : undefined);
    
    // Process environment variables (fallback)
    if (typeof process !== 'undefined' && process.env) {
      console.log('- Process environment vars:');
      console.log('  - NEXT_PUBLIC_DATA_SOURCE:', process.env.NEXT_PUBLIC_DATA_SOURCE);
      console.log('  - VITE_DATA_SOURCE:', process.env.VITE_DATA_SOURCE);
      console.log('  - NEXT_PUBLIC_API_URL:', process.env.NEXT_PUBLIC_API_URL);
      console.log('  - VITE_API_URL:', process.env.VITE_API_URL);
    }
    
    console.log('- localStorage override:', localStorage.getItem('EZSA_DATA_SOURCE'));
  }
};