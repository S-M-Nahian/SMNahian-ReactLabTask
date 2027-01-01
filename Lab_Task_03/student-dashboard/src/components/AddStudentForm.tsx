import { useState, type FormEvent } from 'react'
import { useStudents, type Student } from '../context/StudentContext'

const emptyForm = { name: '', id: '', major: '', gpa: '', courses: '' }

type Fields = typeof emptyForm

type Errors = Partial<Record<keyof Fields, string>>

function validate(fields: Fields, students: Student[]) {
  const errors: Errors = {}
  const id = fields.id.trim()
  const gpa = fields.gpa.trim()

  if (!fields.name.trim()) errors.name = 'Enter a full name.'
  if (!fields.major.trim()) errors.major = 'Enter a major.'

  if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id))) {
    errors.id = 'Enter a numeric student ID.'
  } else if (students.some(student => student.id === Number(id))) {
    errors.id = 'This student ID is already in use.'
  }

  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(gpa) || Number(gpa) > 4) {
    errors.gpa = 'Enter a GPA between 0 and 4.0.'
  }

  return errors
}

const inputs: { name: keyof Fields, label: string, placeholder: string }[] = [
  { name: 'name', label: 'Full Name', placeholder: 'Enter full name' },
  { name: 'id', label: 'Student ID', placeholder: 'e.g. 2301172' },
  { name: 'major', label: 'Major', placeholder: 'e.g. Computer Science' },
  { name: 'gpa', label: 'GPA', placeholder: '0 to 4.0' },
  { name: 'courses', label: 'Courses', placeholder: 'Web Design, Calculus, Algorithms' },
]

export default function AddStudentForm() {
  const { students } = useStudents()
  const [fields, setFields] = useState<Fields>(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const errors = submitted ? validate(fields, students) : {}

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <form id="add-student" className="student-form" onSubmit={handleSubmit} noValidate>
      <h3>Student registration</h3>
      {inputs.map(({ name, label, placeholder }) => (
        <div key={name} className={`form-field field-${name}`}>
          <label htmlFor={`student-${name}`}>{label}</label>
          <input
            id={`student-${name}`}
            name={name}
            inputMode={name === 'id' ? 'numeric' : name === 'gpa' ? 'decimal' : 'text'}
            placeholder={placeholder}
            required={name !== 'courses'}
            aria-invalid={Boolean(errors[name])}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
            value={fields[name]}
            onChange={event => setFields({ ...fields, [name]: event.target.value })}
          />
          {errors[name] && (
            <small className="field-error" id={`${name}-error`} role="alert">{errors[name]}</small>
          )}
          {name === 'courses' && <small>Optional. Separate course names with commas.</small>}
        </div>
      ))}
      <button className="save-student" type="submit">Save student</button>
    </form>
  )
}
