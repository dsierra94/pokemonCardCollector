import { useMemo, useState } from 'react'
import PokeballBackground from './PokeballBackground.jsx'
import PokemonCard, { spriteUrl } from './PokemonCard.jsx'

const pokemons = [
  { id: 1, name: 'Bulbasaur', type: 'Grass', hp: 45, attack: 49 },
  { id: 4, name: 'Charmander', type: 'Fire', hp: 39, attack: 52 },
  { id: 7, name: 'Squirtle', type: 'Water', hp: 44, attack: 48 },
  { id: 25, name: 'Pikachu', type: 'Electric', hp: 35, attack: 55 },
  { id: 6, name: 'Charizard', type: 'Fire', hp: 78, attack: 84 },
  { id: 9, name: 'Blastoise', type: 'Water', hp: 79, attack: 83 },
  { id: 3, name: 'Venusaur', type: 'Grass', hp: 80, attack: 82 },
  { id: 150, name: 'Mewtwo', type: 'Psychic', hp: 106, attack: 110 },
  { id: 39, name: 'Jigglypuff', type: 'Normal', hp: 115, attack: 45 },
  { id: 143, name: 'Snorlax', type: 'Normal', hp: 160, attack: 110 },
  { id: 94, name: 'Gengar', type: 'Ghost', hp: 60, attack: 65 },
  { id: 131, name: 'Lapras', type: 'Water', hp: 130, attack: 85 },
  { id: 133, name: 'Eevee', type: 'Normal', hp: 55, attack: 55 },
  { id: 149, name: 'Dragonite', type: 'Dragon', hp: 91, attack: 134 },
  { id: 59, name: 'Arcanine', type: 'Fire', hp: 90, attack: 110 },
  { id: 65, name: 'Alakazam', type: 'Psychic', hp: 55, attack: 50 },
  { id: 68, name: 'Machamp', type: 'Fighting', hp: 90, attack: 130 },
  { id: 76, name: 'Golem', type: 'Rock', hp: 80, attack: 120 },
  { id: 130, name: 'Gyarados', type: 'Water', hp: 95, attack: 125 },
  { id: 148, name: 'Dragonair', type: 'Dragon', hp: 61, attack: 84 },
]

const SORTS = {
  number: { label: 'Number', compare: (a, b) => a.id - b.id },
  name: { label: 'Name (A-Z)', compare: (a, b) => a.name.localeCompare(b.name) },
  type: { label: 'Type (A-Z)', compare: (a, b) => a.type.localeCompare(b.type) },
  hp: { label: 'HP (high to low)', compare: (a, b) => b.hp - a.hp },
  attack: { label: 'Attack (high to low)', compare: (a, b) => b.attack - a.attack },
  favFirst: { label: 'Favorites first', favorites: 1 },
  favLast: { label: 'No favorites first', favorites: -1 },
}

// Random order, re-rolled whenever the sort criterion changes. Used only to break ties.
const rollTiebreakers = () => Object.fromEntries(pokemons.map((p) => [p.id, Math.random()]))

function App() {
  const [favorites, setFavorites] = useState(() => new Set())
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState('number')
  const [tiebreak, setTiebreak] = useState(rollTiebreakers)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const sort = SORTS[sortKey]
    return pokemons
      .filter((p) => p.name.toLowerCase().includes(q))
      .sort((a, b) => {
        let diff = 0
        if (sort.favorites) diff = (Number(favorites.has(b.id)) - Number(favorites.has(a.id))) * sort.favorites
        else diff = sort.compare(a, b)
        return diff || tiebreak[a.id] - tiebreak[b.id]
      })
  }, [query, sortKey, favorites, tiebreak])

  const changeSort = (key) => {
    setSortKey(key)
    setTiebreak(rollTiebreakers())
  }

  const toggleFavorite = (id) =>
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <>
      <PokeballBackground />
      <main className="page">
        <header className="title">
          <h1>
            <img className="title__logo" src="/img/logo.svg" alt="Pokémon" />
            <span className="title__text">explorer game</span>
          </h1>
          <p className="title__fav">★ Favorites: {favorites.size}</p>
        </header>
        <div className="controls">
          <input
            type="search"
            className="controls__search"
            placeholder="Search by name..."
            aria-label="Search Pokémon by name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="controls__sort"
            aria-label="Sort Pokémon"
            value={sortKey}
            onChange={(e) => changeSort(e.target.value)}
          >
            {Object.entries(SORTS).map(([key, { label }]) => (
              <option key={key} value={key}>
                Sort: {label}
              </option>
            ))}
          </select>
        </div>
        {visible.length === 0 && <p className="empty">No Pokémon match "{query}".</p>}
        <section className="grid">
          {visible.map((p) => (
            <PokemonCard
              key={p.id}
              {...p}
              sprite={spriteUrl(p.id)}
              isFavorite={favorites.has(p.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </section>
      </main>
    </>
  )
}

export default App
