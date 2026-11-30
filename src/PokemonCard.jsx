const TYPE_COLORS = {
  Grass: '#78c850',
  Fire: '#f08030',
  Water: '#6890f0',
  Electric: '#f8d030',
  Psychic: '#f85888',
  Normal: '#a8a878',
  Ghost: '#705898',
  Dragon: '#7038f8',
  Fighting: '#c03028',
  Rock: '#b8a038',
}

export function spriteUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
}

function PokemonCard({ id, name, type, hp, attack, sprite, isFavorite, onToggleFavorite }) {
  return (
    <article className={`card${isFavorite ? ' card--fav' : ''}`}>
      <button
        type="button"
        className={`star${isFavorite ? ' star--on' : ''}`}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
        onClick={() => onToggleFavorite(id)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
      <span className="card__id">No.{String(id).padStart(3, '0')}</span>
      <img className="card__sprite" src={sprite} alt={name} loading="lazy" />
      <h2 className="card__name">{name}</h2>
      <span className="card__type" style={{ background: TYPE_COLORS[type] ?? '#888' }}>
        {type}
      </span>
      <dl className="card__stats">
        <div>
          <dt>HP</dt>
          <dd>{hp}</dd>
        </div>
        <div>
          <dt>ATK</dt>
          <dd>{attack}</dd>
        </div>
      </dl>
    </article>
  )
}

export default PokemonCard
