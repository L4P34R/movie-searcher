import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import MovieList from '../components/MovieList'
import { searchMovies } from '../services/omdb'

export default function Home() {
  const [filters, setFilters] = useState({ year: '', type: '' })
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSearch(query) {
    setLoading(true); setError('')
    try {
      const { results, error: apiError } = await searchMovies({ query, year: filters.year, type: filters.type })
      if (apiError) setError(apiError)
      setItems(results)
    } catch (e) { setError(e.message) }
    setLoading(false)
  }

  return (
    <main>
      <SearchBar onSearch={handleSearch} />
      <Filters value={filters} onChange={setFilters} />
      {loading && <p>Loading…</p>}
      {error && <p style={{color:'red'}}>{error}</p>}
      <MovieList items={items} />
    </main>
  )
}