import "./PokedexEntryCard.css";

export default function PokedexEntryCard({
  number,
  name,
  sprite,
  isCaught,
  onClick,
}) {
  const formattedNumber = String(number).padStart(3, "0");

  return (
    <button
      type="button"
      className={`pokedex-entry ${isCaught ? "pokedex-entry--caught" : ""}`}
      onClick={onClick}
      aria-pressed={isCaught}
      aria-label={`${name}, ${isCaught ? "caught" : "not caught"}`}
    >
      <div className="pokedex-entry__sprite-container">
        {isCaught ? (
          <img
            className="pokedex-entry__sprite"
            src={sprite}
            alt={`${name} sprite`}
            loading="lazy"
          />
        ): (
          <img
            className="pokedex-entry__sprite blur"
            src={sprite}
            alt={`${name} sprite`}
            loading="lazy"
          />
        )}
      </div>

      <div className="pokedex-entry__info">
        <span className="pokedex-entry__number">
          #{formattedNumber}
        </span>

        <span className="pokedex-entry__name">
          {name}
        </span>

        {isCaught && (
          <span className="pokedex-entry__caught">
            ✓ Caught
          </span>
        )}
      </div>
    </button>
  );
}