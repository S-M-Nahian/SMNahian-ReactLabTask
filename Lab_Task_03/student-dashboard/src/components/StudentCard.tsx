import { useStudents } from '../context/StudentContext'
import PropTypes from 'prop-types'
import { GraduationCap, Heart, Trash2 } from 'lucide-react'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'

const studentProps = {
  name: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
  avatar: PropTypes.string.isRequired,
  major: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.arrayOf(PropTypes.shape(CourseTag.propTypes).isRequired).isRequired,
}

type StudentProps = PropTypes.InferProps<typeof studentProps>

export default function StudentCard(props: StudentProps) {
  if (import.meta.env.DEV) {
    PropTypes.checkPropTypes(studentProps, props, 'prop', 'StudentCard')
  }

  const { name, id, avatar, major, gpa, credits, courses } = props
  const { favoriteIds, toggleFavorite, removeStudent } = useStudents()
  const isFavorite = favoriteIds.has(id)

  return (
    <article className="student-card" aria-labelledby={`student-${id}`}>
      <div className="profile">
        <img src={avatar} alt="" width="64" height="64" />
        <div>
          <h3 id={`student-${id}`}>{name}</h3>
          <p className="student-id">ID {id}</p>
        </div>
        <button
          type="button"
          className="favorite-button rose"
          aria-label={`Favorite ${name}`}
          aria-pressed={isFavorite}
          onClick={() => toggleFavorite(id)}
        >
          <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </div>

      <p className="major">
        <GraduationCap size={18} aria-hidden="true" />
        {major}
      </p>

      <dl className="academic-stats">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Credits" value={credits} />
      </dl>

      <h4>{courses.length ? 'Enrolled courses' : 'No courses yet'}</h4>
      <ul className="tags">
        {courses.map(course => (
          <li key={course.courseName}>
            <CourseTag courseName={course.courseName} color={course.color} />
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="remove-student"
        aria-label={`Remove student ${name}`}
        onClick={() => removeStudent(id)}
      >
        <Trash2 size={16} aria-hidden="true" />
        Remove student
      </button>
    </article>
  )
}

StudentCard.propTypes = studentProps
