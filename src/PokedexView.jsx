import { useState } from "react";

import { usePokedex } from "./hooks/usePokedex.jsx";
import { useCaught } from "./hooks/useCaught.jsx";
import { generations } from "./utils/genUtils.js";

import PokedexEntryCard from "./views/PokedexEntryCard.jsx";
import "./PokedexView.css";

function PokedexView() {
  const { dex, loading, error } = usePokedex();

  const {
    caught,
    toggleCaught,
    loading: caughtLoading
  } = useCaught();

  // Filter states
  const [ownershipFilter, setOwnershipFilter] = useState("all");
  const [generationFilter, setGenerationFilter] = useState("all");

  if (loading || caughtLoading) {
    return <p>Loading Pokédex...</p>;
  }

  if (error) {
    return <p>Failed to load Pokédex.</p>;
  }

  // Filter by ownership
  const filteredDex = dex.filter((entry) => {
    const isCaught = caught.has(entry.entry_number);

    if (ownershipFilter === "owned" && !isCaught) {
      return false;
    }

    if (ownershipFilter === "not-owned" && isCaught) {
      return false;
    }

    return true;
  });

  // Filter generations
  const visibleGenerations = generations.filter(
    (generation) =>
      generationFilter === "all" ||
      generation.id === Number(generationFilter)
  );

  return (
    <div className="pokedex-container">

      {/* Filters */}
      <div className="pokedex-filters">

        <div className="pokedex-filter">
          <label htmlFor="ownership-filter">
            Ownership
          </label>

          <select
            id="ownership-filter"
            value={ownershipFilter}
            onChange={(e) => setOwnershipFilter(e.target.value)}
          >
            <option value="all">All Pokémon</option>
            <option value="owned">Owned</option>
            <option value="not-owned">Not Owned</option>
          </select>
        </div>

        <div className="pokedex-filter">
          <label htmlFor="generation-filter">
            Generation
          </label>

          <select
            id="generation-filter"
            value={generationFilter}
            onChange={(e) => setGenerationFilter(e.target.value)}
          >
            <option value="all">All Generations</option>

            {generations.map((generation) => (
              <option
                key={generation.id}
                value={generation.id}
              >
                {generation.name}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Total caught */} 
      <div className="total-caught__container">
        <h2 className="total-caught__title">Total Caught

          <span className="total-caught__progress">{caught.size}/{dex.length} Caught</span>
        </h2>
        
      </div>

      {/* Generation sections */}
      {visibleGenerations.map((generation) => {
        const pokemon = filteredDex.filter(
          (entry) =>
            entry.entry_number >= generation.start &&
            entry.entry_number <= generation.end
        );

        if (pokemon.length === 0) return null;

        const caughtCount = pokemon.filter(
          (entry) => caught.has(entry.entry_number)
        ).length;

        return (
          <section
            key={generation.id}
            className="pokedex-generation"
          >
            <h2 className="pokedex-generation__title">
              {generation.name}

              <span className="pokedex-generation__progress">
                {caughtCount} / {generation.end - generation.start + 1} Caught
              </span>
            </h2>

            <div className="pokedex-view">
              {pokemon.map((entry) => (
                <PokedexEntryCard
                  key={entry.entry_number}
                  number={entry.entry_number}
                  name={entry.pokemon_species.name}
                  sprite={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${entry.entry_number}.png`}
                  isCaught={caught.has(entry.entry_number)}
                  onClick={() => toggleCaught(entry.entry_number)}
                />
              ))}
            </div>
          </section>
        );
      })}

    </div>
  );
}

export default PokedexView;