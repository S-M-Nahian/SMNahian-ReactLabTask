import { useEffect, useState } from 'react'
import { BookOpen, ChartNoAxesColumn, LoaderCircle, UserPlus, UsersRound, X } from 'lucide-react'
import AddStudentForm from './components/AddStudentForm'
import StatBadge from './components/StatBadge'
import DashboardHeader from './components/DashboardHeader'
import SearchBar from './components/SearchBar'
import SortControls from './components/SortControls'
import StudentCard from './components/StudentCard'
import { useStudents, type Student } from './context/StudentContext'
import './App.css'

export default function App() {
  const { students, loading, query, sortBy } = useStudents()
  const [formOpen, setFormOpen] = useState(false)
  const [addedStudent, setAddedStudent] = useState<Student | null>(null)

  function handleSuccess(student: Student) {
    setAddedStudent(student)
    setFormOpen(false)
  }

  useEffect(() => {
    if (!addedStudent) return
    const timer = setTimeout(() => setAddedStudent(null), 3000)
    return () => clearTimeout(timer)
  }, [addedStudent])

  const normalizedQuery = query.trim().toLowerCase()
  const visibleStudents = students.filter(student =>
    student.name.toLowerCase().includes(normalizedQuery) ||
    student.major.toLowerCase().includes(normalizedQuery),
  )
  const displayedCount = visibleStudents.length

  useEffect(() => {
    if (loading) return

    const previousTitle = document.title
    document.title = `Dashboard — ${displayedCount} ${displayedCount === 1 ? 'Student' : 'Students'}`

    return () => {
      document.title = previousTitle
    }
  }, [displayedCount, loading])

  if (loading) {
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
          <div className="directory-title">
            <h2 id="directory-heading">Student directory</h2>
            <button
              type="button"
              className="add-student"
              aria-expanded={formOpen}
              aria-controls={formOpen ? 'add-student' : undefined}
              onClick={() => setFormOpen(open => !open)}
            >
              {formOpen ? <X size={18} aria-hidden="true" /> : <UserPlus size={18} aria-hidden="true" />}
              {formOpen ? 'Cancel' : 'Add student'}
            </button>
          </div>
          {formOpen && <AddStudentForm onSuccess={handleSuccess} />}
          {addedStudent && (
            <p className="success-message green" role="status">
              {addedStudent.name} added successfully.
            </p>
          )}
          <div className="directory-controls">
            <SearchBar />
            <SortControls />
          </div>
          {visibleStudents.length === 0 && (
            <p className="empty-results" role="status">
              {students.length
                ? 'No students found. Try another name or major.'
                : 'Use Add student to register your first student.'}
            </p>
          )}
          <div className="student-grid">
            {visibleStudents.map(student => (
              <StudentCard key={student.id} {...student} />
            ))}
          </div>
        </section>

        <section id="courses" aria-labelledby="courses-heading">
          <h2 id="courses-heading">Course enrollment</h2>
          {courseCounts.size === 0 && <p className="empty-results">No courses enrolled yet.</p>}
          <ul className="course-list" hidden={courseCounts.size === 0}>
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
