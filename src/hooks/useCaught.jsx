import { useState, useEffect } from 'react';
import { get, set } from 'idb-keyval';

const CACHE_KEY = "caught_pokemon_v1";

export function useCaught() {
    const [caught, setCaught] = useState(new Set());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;

        async function loadCaught() {
            try {
                const cached = await get(CACHE_KEY);

                if (active) {
                    setCaught(new Set(cached ?? []));
                }

            } catch (err) {
                console.error("Failed to load caught Pokémon:", error);
                setError(err);
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadCaught();

        return () => {
            active = false;
        };

    }, []);

    async function toggleCaught(number) {
        if (loading) return;

        const updated = new Set(caught);

        if (updated.has(number)) {
            updated.delete(number);
        } else {
            updated.add(number);
        }

        setCaught(updated);

        try {
            await set(CACHE_KEY, [...updated]);
        } catch (error) {
            console.error("Failed to save caught Pokémon:", error);
            setError(error);
        }
    }

    return { caught, toggleCaught, loading, error }

}