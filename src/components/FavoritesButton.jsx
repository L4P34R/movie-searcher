import { useFavorites } from '../context/FavoritesContext'

export default function FavoritesButton({ movie }) {
  const { isFavorite, add, remove } = useFavorites()
  const fav = isFavorite(movie.imdbID)
  return (
    <button className="button ghost" onClick={() => fav ? remove(movie.imdbID) : add(movie)}>
      {fav ? '★' : '☆'}
    </button>
  )
}