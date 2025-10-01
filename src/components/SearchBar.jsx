import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')
  const submit = (e) => { e.preventDefault(); onSearch(query.trim()) }
  return (
    <form onSubmit={submit} className="row" style={{ gap: 8 }}>
      <input className="input" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search for a movie…" />
      <button className="button">Search</button>
    </form>
  )
}