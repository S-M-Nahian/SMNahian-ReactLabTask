import { useStudents } from '../context/StudentContext'

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'gpa', label: 'GPA (high to low)' },
] as const

export type SortBy = (typeof sortOptions)[number]['value']

export default function SortControls(_props: { sortBy?: SortBy, onSortChange?: (sort: SortBy) => void }) {
  const { sortBy, setSortBy } = useStudents()

  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      {sortOptions.map(option => (
        <button
          key={option.value}
          type="button"
          aria-pressed={sortBy === option.value}
          onClick={() => setSortBy(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
