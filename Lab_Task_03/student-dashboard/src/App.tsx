import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { BookOpen, ChartNoAxesColumn, LoaderCircle, UsersRound } from 'lucide-react'
import StatBadge from './components/StatBadge'
import DashboardHeader from './components/DashboardHeader'
import SearchBar from './components/SearchBar'
import SortControls, { type SortBy } from './components/SortControls'
import StudentCard from './components/StudentCard'
import { students as sampleStudents } from './data/students'
import './App.css'

const appProps = {
  students: PropTypes.arrayOf(PropTypes.shape(StudentCard.propTypes).isRequired),
}

type AppProps = PropTypes.InferProps<typeof appProps>

export default function App(props: AppProps) {
  if (import.meta.env.DEV) {
    PropTypes.checkPropTypes(appProps, props, 'prop', 'App')
  }

  const sourceStudents = props.students ?? sampleStudents
  const [students, setStudents] = useState<typeof sourceStudents | null>(null)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortBy>('default')
  const [favoriteIds, setFavoriteIds] = useState(new Set<number>())

  function handleFavoriteChange(id: number, favorite: boolean) {
    setFavoriteIds(current => {
      const updated = new Set(current)
      if (favorite) {
        updated.add(id)
      } else {
        updated.delete(id)
      }
      return updated
    })
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(sourceStudents)
    }, 1500)

    return () => clearTimeout(timer)
  }, [sourceStudents])

  const normalizedQuery = query.trim().toLowerCase()
  const visibleStudents = students?.filter(student =>
    student.name.toLowerCase().includes(normalizedQuery) ||
    student.major.toLowerCase().includes(normalizedQuery),
  )
  const displayedCount = visibleStudents?.length

  useEffect(() => {
    if (displayedCount === undefined) return

    const previousTitle = document.title
    document.title = `Dashboard — ${displayedCount} ${displayedCount === 1 ? 'Student' : 'Students'}`

    return () => {
      document.title = previousTitle
    }
  }, [displayedCount])

  if (students === null || !visibleStudents) {
    return (
      <main className="container loading-screen">
        <p role="status">
          <LoaderCircle size={28} aria-hidden="true" />
          Loading students...
        </p>
      </main>
    )
  }

  if (sortBy === 'name') {
    visibleStudents.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sortBy === 'gpa') {
    visibleStudents.sort((a, b) => b.gpa - a.gpa)
  }

  const totalGpa = students.reduce((sum, student) => sum + student.gpa, 0)
  const averageGpa = students.length ? (totalGpa / students.length).toFixed(2) : '—'
  const courseCounts = new Map<string, number>()

  for (const student of students) {
    for (const { courseName } of student.courses) {
      courseCounts.set(courseName, (courseCounts.get(courseName) ?? 0) + 1)
    }
  }

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Explore student profiles, academic progress and course enrollment."
        semester="Fall 2026"
        favoriteCount={favoriteIds.size}
      />

      <main className="container">
        <section className="summary" aria-label="Academic overview">
          <div className="metric purple">
            <UsersRound aria-hidden="true" />
            <dl><StatBadge label="Total students" value={students.length} /></dl>
          </div>
          <div className="metric green">
            <ChartNoAxesColumn aria-hidden="true" />
            <dl><StatBadge label="Average GPA" value={averageGpa} /></dl>
          </div>
          <div className="metric blue">
            <BookOpen aria-hidden="true" />
            <dl><StatBadge label="Active courses" value={courseCounts.size} /></dl>
          </div>
        </section>

        <section id="students" aria-labelledby="directory-heading">
          <h2 id="directory-heading">Student directory</h2>
          <div className="directory-controls">
            <SearchBar query={query} onQueryChange={setQuery} />
            <SortControls sortBy={sortBy} onSortChange={setSortBy} />
          </div>
          {visibleStudents.length === 0 && (
            <p className="empty-results" role="status">No students found. Try another name or major.</p>
          )}
          <div className="student-grid">
            {visibleStudents.map(student => (
              <StudentCard
                key={student.id}
                {...student}
                initialFavorite={favoriteIds.has(student.id)}
                onFavoriteChange={handleFavoriteChange}
              />
            ))}
          </div>
        </section>

        <section id="courses" aria-labelledby="courses-heading">
          <h2 id="courses-heading">Course enrollment</h2>
          <ul className="course-list">
            {Array.from(courseCounts, ([name, count]) => (
              <li key={name}>
                <span>{name}</span>
                <span>{count} {count === 1 ? 'student' : 'students'}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}

App.propTypes = appProps
