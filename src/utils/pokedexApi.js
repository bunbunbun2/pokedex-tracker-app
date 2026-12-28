const DEX_URL = 'https://pokeapi.co/api/v2/pokedex/1/';

export const getNationalDex = async () => {
    const response = await fetch(DEX_URL);

    if (!response.ok) {
        throw new Error(
            `Failed to fetch National Dex: ${response.status}`
        );
    }

    const data = await response.json();

    if (!Array.isArray(data.pokemon_entries)) {
        throw new Error('Invalid National Dex response');
    }

    return data.pokemon_entries;
};