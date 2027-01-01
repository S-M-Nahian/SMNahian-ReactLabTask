import { Search } from 'lucide-react'
import { useStudents } from '../context/StudentContext'

export default function SearchBar(_props: { query?: string, onQueryChange?: (value: string) => void }) {
  const { query, setQuery } = useStudents()

  return (
    <div className="search-bar">
      <Search size={18} aria-hidden="true" />
      <input
        type="search"
        aria-label="Search students by name or major"
        placeholder="Search by name or major"
        value={query}
        onChange={event => setQuery(event.target.value)}
      />
    </div>
  )
}
