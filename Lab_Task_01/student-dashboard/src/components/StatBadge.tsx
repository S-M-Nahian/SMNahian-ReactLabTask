import PropTypes from 'prop-types'

const statBadgeProps = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
}

type StatBadgeProps = PropTypes.InferProps<typeof statBadgeProps>

export default function StatBadge(props: StatBadgeProps) {
  if (import.meta.env.DEV) {
    PropTypes.checkPropTypes(statBadgeProps, props, 'prop', 'StatBadge')
  }

  return (
    <div className="stat-badge">
      <dt>{props.label}</dt>
      <dd>{props.value}</dd>
    </div>
  )
}

StatBadge.propTypes = statBadgeProps
