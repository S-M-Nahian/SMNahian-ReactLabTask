import { useContext } from 'react'
import PropTypes from 'prop-types'
import { CalendarDays, GraduationCap, Heart, Moon, Sun } from 'lucide-react'
import { useStudents } from '../context/StudentContext'
import { ThemeContext } from '../context/ThemeContext'

const headerProps = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  semester: PropTypes.string.isRequired,
  favoriteCount: PropTypes.number,
}

type HeaderProps = PropTypes.InferProps<typeof headerProps>

export default function DashboardHeader(props: HeaderProps) {
  if (import.meta.env.DEV) {
    PropTypes.checkPropTypes(headerProps, props, 'prop', 'DashboardHeader')
  }

  const { favoriteIds } = useStudents()
  const themeContext = useContext(ThemeContext)
  if (!themeContext) throw new Error('DashboardHeader requires ThemeProvider')
  const { theme, toggleTheme } = themeContext
  const dark = theme === 'dark'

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
          <div className="header-actions">
            <span className="semester">
              <CalendarDays size={17} aria-hidden="true" />
              {props.semester}
            </span>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Dark mode"
              aria-pressed={dark}
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <div className="container introduction">
        <div>
          <h1>{props.title}</h1>
          <p>{props.tagline}</p>
        </div>
        <span className="favorite-count rose" aria-live="polite">
          <Heart size={18} fill="currentColor" aria-hidden="true" />
          Favorites: {favoriteIds.size}
        </span>
      </div>
    </header>
  )
}

DashboardHeader.propTypes = headerProps
