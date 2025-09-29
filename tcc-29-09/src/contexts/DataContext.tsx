import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface DataContextType {
  products: any[];
  customers: any[];
  sales: any[];
  purchases: any[];
  aiInsights: any[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [sales, setSales] = useState<any[]>([]);
  const [purchases, setPurchases] = useState<any[]>([]);
  const [aiInsights, setAiInsights] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (table: string, setter: React.Dispatch<React.SetStateAction<any[]>>, select: string = '*') => {
    try {
      const { data, error } = await supabase.from(table).select(select).order('created_at', { ascending: false });
      if (error) throw error;
      setter(data || []);
    } catch (err: any) {
      console.error(`Error fetching ${table}:`, err);
      setError(`Failed to fetch ${table}`);
    }
  }, []);

  const fetchAllData = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      console.warn('Supabase not configured, skipping data fetch.');
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    await Promise.all([
      fetchData('products', setProducts),
      fetchData('customers', setCustomers),
      fetchData('sales', setSales, '*, products (name, sku), customers (name, email)'),
      fetchData('purchases', setPurchases, '*, products (name, sku)'),
      fetchData('ai_insights', setAiInsights, '*'),
    ]);
    setLoading(false);
  }, [fetchData]);

  useEffect(() => {
    fetchAllData();

    if (!isSupabaseConfigured()) return;

    const changes = supabase.channel('public-db-changes')
      .on('postgres_changes', { event: '*', schema: 'public' }, (payload) => {
        console.log('Change received, refetching data:', payload);
        fetchAllData();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(changes);
    };
  }, [fetchAllData]);

  const value = {
    products,
    customers,
    sales,
    purchases,
    aiInsights,
    loading,
    error,
    refetch: fetchAllData,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
