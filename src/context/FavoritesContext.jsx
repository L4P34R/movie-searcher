import { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const FavCtx = createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('favorites', [])

  const value = useMemo(() => ({
    favorites,
    isFavorite: (id) => favorites.some(m => m.imdbID === id),
    add: (movie) => setFavorites(prev => prev.some(m => m.imdbID === movie.imdbID) ? prev : [...prev, movie]),
    remove: (id) => setFavorites(prev => prev.filter(m => m.imdbID !== id)),
    clear: () => setFavorites([])
  }), [favorites, setFavorites])

  return <FavCtx.Provider value={value}>{children}</FavCtx.Provider>
}

export function useFavorites() {
  return useContext(FavCtx)
}