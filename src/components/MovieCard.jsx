import { Link } from 'react-router-dom'
import FavoritesButton from './FavoritesButton'

export default function MovieCard({ movie }) {
  const { Title, Year, Poster, imdbID } = movie
  const poster = Poster !== 'N/A' ? Poster : `https://placehold.co/300x450?text=${Title}`
  return (
    <div className="card">
      <Link to={`/movie/${imdbID}`}>
        <img src={poster} alt={`${Title} poster`} />
      </Link>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
        <div>
          <strong>{Title}</strong>
          <div className="helper">{Year}</div>
        </div>
        <FavoritesButton movie={movie} />
      </div>
    </div>
  )
}