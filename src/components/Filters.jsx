export default function Filters({ value, onChange }) {
  return (
    <div className="row" style={{ gap: 8, marginTop: 8 }}>
      <input className="input" placeholder="Year" value={value.year} onChange={e => onChange({ ...value, year: e.target.value })} />
      <select className="select" value={value.type} onChange={e => onChange({ ...value, type: e.target.value })}>
        <option value="">All types</option>
        <option value="movie">Movie</option>
        <option value="series">Series</option>
        <option value="episode">Episode</option>
      </select>
    </div>
  )
}