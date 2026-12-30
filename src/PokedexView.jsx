import { useState } from "react";

import { usePokedex } from "./hooks/usePokedex.jsx";
import { useCaught } from "./hooks/useCaught.jsx";
import { generations } from "./utils/genUtils.js";

import PokemonGrid  from "./views/PokemonGrid.jsx";
import "./PokedexView.css";
import { NavBar } from "./views/NavBar.jsx";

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
      <NavBar />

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
        return (
          <PokemonGrid 
          key={generation.id}
          generation={generation} 
          pokemon={pokemon} 
          caught={caught} 
          toggleCaught={toggleCaught}/>
        );
        
      })}

    </div>
  );
}

export default PokedexView;