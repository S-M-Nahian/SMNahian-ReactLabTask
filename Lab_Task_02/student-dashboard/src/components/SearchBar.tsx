import PropTypes from 'prop-types'
import { Search } from 'lucide-react'

const searchBarProps = {
  query: PropTypes.string.isRequired,
  onQueryChange: PropTypes.func.isRequired,
}

type SearchBarProps = {
  query: string
  onQueryChange: (value: string) => void
}

export default function SearchBar(props: SearchBarProps) {
  if (import.meta.env.DEV) {
    PropTypes.checkPropTypes(searchBarProps, props, 'prop', 'SearchBar')
  }

  const { query, onQueryChange } = props

  return (
    <div className="search-bar">
      <Search size={18} aria-hidden="true" />
      <input
        type="search"
        aria-label="Search students by name or major"
        placeholder="Search by name or major"
        value={query}
        onChange={event => onQueryChange(event.target.value)}
      />
    </div>
  )
}

SearchBar.propTypes = searchBarProps
