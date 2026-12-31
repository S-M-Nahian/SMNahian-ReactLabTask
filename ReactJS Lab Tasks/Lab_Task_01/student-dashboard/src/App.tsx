import PropTypes from 'prop-types'
import DashboardHeader from './components/DashboardHeader'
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

  const students = props.students ?? sampleStudents

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Explore student profiles, academic progress and course enrollment."
        semester="Fall 2026"
      />

      <main className="container">
        <section id="students" aria-labelledby="directory-heading">
          <h2 id="directory-heading">Student directory</h2>
          <div className="student-grid">
            {students.map(student => (
              <StudentCard key={student.id} {...student} />
            ))}
          </div>
        </section>
      </main>
    </>
  )
}

App.propTypes = appProps
