const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const BASE = 'https://www.omdbapi.com/'

function buildUrl(params) {
  const url = new URL(BASE)
  url.searchParams.set('apikey', API_KEY)
  Object.entries(params).forEach(([k, v]) => {
    if (v) url.searchParams.set(k, v)
  })
  return url.toString()
}

export async function searchMovies({ query, page = 1, year = '', type = '' }) {
  if (!API_KEY) throw new Error('Missing OMDB API key')
  const url = buildUrl({ s: query, page, y: year, type })
  const res = await fetch(url)
  const data = await res.json()
  if (data.Response === 'False') return { results: [], totalResults: 0, error: data.Error }
  return { results: data.Search, totalResults: Number(data.totalResults) }
}

export async function fetchDetails(id) {
  if (!API_KEY) throw new Error('Missing OMDB API key')
  const url = buildUrl({ i: id, plot: 'full' })
  const res = await fetch(url)
  const data = await res.json()
  if (data.Response === 'False') throw new Error(data.Error)
  return data
}