import PropTypes from 'prop-types'

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'gpa', label: 'GPA (high to low)' },
] as const

export type SortBy = (typeof sortOptions)[number]['value']

const sortControlsProps = {
  sortBy: PropTypes.oneOf(sortOptions.map(option => option.value)).isRequired,
  onSortChange: PropTypes.func.isRequired,
}

type SortControlsProps = {
  sortBy: SortBy
  onSortChange: (value: SortBy) => void
}

export default function SortControls(props: SortControlsProps) {
  if (import.meta.env.DEV) {
    PropTypes.checkPropTypes(sortControlsProps, props, 'prop', 'SortControls')
  }

  const { sortBy, onSortChange } = props

  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      {sortOptions.map(option => (
        <button
          key={option.value}
          type="button"
          aria-pressed={sortBy === option.value}
          onClick={() => onSortChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

SortControls.propTypes = sortControlsProps
