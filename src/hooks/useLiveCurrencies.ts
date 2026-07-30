import { useCallback, useEffect, useState } from 'react';
import { currencies as fallbackCurrencies, type Currency } from '@/data/content';

const RATES_URL = 'https://open.er-api.com/v6/latest/INR';
const CACHE_KEY = 'ccs_live_rates_v1';
const CACHE_TTL_MS = 30 * 60 * 1000; // treat a cached read as fresh for 30 min
const REFRESH_INTERVAL_MS = 15 * 60 * 1000; // poll for new rates every 15 min

type CachedRates = { rates: Record<string, number>; fetchedAt: number };

function readCache(): CachedRates | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedRates;
    if (!parsed?.rates || !parsed?.fetchedAt) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(entry: CachedRates) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // sessionStorage may be unavailable (e.g. private browsing) — safe to skip caching
  }
}

export function useLiveCurrencies() {
  const [rates, setRates] = useState<Record<string, number> | null>(() => readCache()?.rates ?? null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(() => {
    const cached = readCache();
    return cached ? new Date(cached.fetchedAt) : null;
  });
  const [isLive, setIsLive] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchRates = useCallback(async (force = false) => {
    if (!force) {
      const cached = readCache();
      if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
        setRates(cached.rates);
        setLastUpdated(new Date(cached.fetchedAt));
        setIsLive(true);
        setLoading(false);
        return;
      }
    }

    try {
      const res = await fetch(RATES_URL);
      if (!res.ok) throw new Error(`Rate request failed: ${res.status}`);
      const data = await res.json();
      if (data?.result !== 'success' || !data?.rates) throw new Error('Unexpected rate payload');

      const fetchedAt = Date.now();
      setRates(data.rates);
      setLastUpdated(new Date(fetchedAt));
      setIsLive(true);
      writeCache({ rates: data.rates, fetchedAt });
    } catch {
      // Keep whatever we had (cached or fallback); just mark rates as not-live
      setIsLive((prev) => prev && rates !== null);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchRates();
    const id = setInterval(() => fetchRates(true), REFRESH_INTERVAL_MS);
    return () => clearInterval(id);
  }, [fetchRates]);

  const merged: Currency[] = fallbackCurrencies.map((c) =>
    rates && typeof rates[c.code] === 'number' ? { ...c, rate: rates[c.code] } : c,
  );

  return {
    currencies: merged,
    isLive,
    loading,
    lastUpdated,
    refresh: () => fetchRates(true),
  };
}
