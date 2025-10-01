import MovieCard from './MovieCard'

export default function MovieList({ items }) {
  if (!items.length) return <p className="helper">No movies found.</p>
  return <div className="grid">{items.map(m => <MovieCard key={m.imdbID} movie={m} />)}</div>
}