import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchDetails } from '../services/omdb'
import FavoritesButton from '../components/FavoritesButton'

export default function Details() {
  const { id } = useParams()
  const nav = useNavigate()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDetails(id)
      .then(setData)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Loading…</p>
  if (error) return <p style={{color:'red'}}>{error}</p>

  return (
    <main>
      <button className="button ghost" onClick={() => nav(-1)}>← Back</button>
      <h1>{data.Title} ({data.Year})</h1>
      <FavoritesButton movie={data} />
      <p>{data.Plot}</p>
      <p>Rating: {data.imdbRating}</p>
    </main>
  )
}