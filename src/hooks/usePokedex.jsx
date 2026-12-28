import { useState, useEffect } from 'react';
import { get, set } from 'idb-keyval';
import { getNationalDex } from '../utils/pokedexApi';

const CACHE_KEY = 'national_pokedex_v1';

export function usePokedex() {
  const [dex, setDex] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadPokedex() {
      try {
        // 1. Check local IndexedDB cache first
        const cachedData = await get(CACHE_KEY);

        if (cachedData) {
          if (isMounted) {
            setDex(cachedData);
            setLoading(false);
          }
          return;
        }

        // 2. If not cached, call your API
        const freshData = await getNationalDex();

        // 3. Store in IndexedDB for future sessions
        await set(CACHE_KEY, freshData);

        if (isMounted) {
          setDex(freshData);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err);
          setLoading(false);
        }
      }
    }

    loadPokedex();

    return () => {
      isMounted = false;
    };
  }, []);

  return { dex, loading, error };
}
