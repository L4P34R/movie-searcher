import { Routes, Route, Link } from 'react-router-dom'
import { FavoritesProvider } from './context/FavoritesContext'
import ThemeToggle from './components/ThemeToggle'
import Home from './pages/Home'
import Details from './pages/Details'
import Favorites from './pages/Favorites'

export default function App() {
  return (
    <FavoritesProvider>
      <div className="container">
        <header className="header">
          <Link to="/" className="brand">🎬 Movie Search</Link>
          <nav className="row">
            <Link className="button ghost" to="/favorites">Favorites</Link>
            <ThemeToggle />
          </nav>
        </header>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<Details />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </div>
    </FavoritesProvider>
  )
}