import { useFavorites } from '../context/FavoritesContext'
import MovieList from '../components/MovieList'

export default function Favorites() {
  const { favorites } = useFavorites()
  return (
    <main>
      <h1>Favorites</h1>
      <MovieList items={favorites} />
    </main>
  )
}