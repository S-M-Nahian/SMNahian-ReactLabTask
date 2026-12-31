import PropTypes from 'prop-types'

const courseTagProps = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
}

type CourseTagProps = PropTypes.InferProps<typeof courseTagProps>

export default function CourseTag(props: CourseTagProps) {
  if (import.meta.env.DEV) {
    PropTypes.checkPropTypes(courseTagProps, props, 'prop', 'CourseTag')
  }

  const { courseName, color } = props

  return <span className={`course-tag ${color}`}>{courseName}</span>
}

CourseTag.propTypes = courseTagProps
