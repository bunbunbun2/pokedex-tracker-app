import { useState } from "react";

import PokedexEntryCard from "./PokedexEntryCard";

import "./PokemonGrid.css";

function PokemonGrid({generation, pokemon, caught, toggleCaught}) {
  const [hide, setHide]= useState(false);

  const onClick = () => {
    setHide(prev => !prev);
  }

  const caughtCount = pokemon.filter(
    (entry) => caught.has(entry.entry_number)
  ).length;

      return (
        <section
              key={generation.id}
                  className="pokedex-generation"
              >
              <h2 className="pokedex-generation__title"
              onClick={onClick}>
                  {generation.name}
          
                      <span className="pokedex-generation__progress">
                          {caughtCount} / {generation.end - generation.start + 1} Caught
                        </span>
                      </h2>
          
        <div className={`pokedex-view-wrapper ${hide ? "hide" : ""}`}>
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
        </div>
        </section>
      );
}

export default PokemonGrid;