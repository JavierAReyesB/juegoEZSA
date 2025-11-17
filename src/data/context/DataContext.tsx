"use client";

import { createContext, useContext, ReactNode } from "react";
import type { DataAdapter } from "@/data/adapters/DataAdapter";
import { LocalMockAdapter } from "@/data/adapters/local/LocalMockAdapter";

const DataContext = createContext<DataAdapter | null>(null);

interface DataProviderProps {
  children: ReactNode;
  adapter?: DataAdapter;
}

export function DataProvider({ children, adapter = new LocalMockAdapter() }: DataProviderProps) {
  return (
    <DataContext.Provider value={adapter}>
      {children}
    </DataContext.Provider>
  );
}

export function useData(): DataAdapter {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within DataProvider");
  return context;
}