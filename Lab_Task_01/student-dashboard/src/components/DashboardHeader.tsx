import PropTypes from 'prop-types'
import { CalendarDays, GraduationCap } from 'lucide-react'

const headerProps = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  semester: PropTypes.string.isRequired,
}

type HeaderProps = PropTypes.InferProps<typeof headerProps>

export default function DashboardHeader(props: HeaderProps) {
  if (import.meta.env.DEV) {
    PropTypes.checkPropTypes(headerProps, props, 'prop', 'DashboardHeader')
  }

  return (
    <header id="overview">
      <div className="topbar">
        <div className="container bar-content">
          <a className="brand" href="#overview">
            <GraduationCap size={34} aria-hidden="true" />
            CampusDesk
          </a>
          <nav aria-label="Dashboard">
            <a href="#overview">Overview</a>
            <a href="#students">Students</a>
            <a href="#courses">Courses</a>
          </nav>
          <span className="semester">
            <CalendarDays size={17} aria-hidden="true" />
            {props.semester}
          </span>
        </div>
      </div>

      <div className="container introduction">
        <h1>{props.title}</h1>
        <p>{props.tagline}</p>
      </div>
    </header>
  )
}

DashboardHeader.propTypes = headerProps
