import { useState, type FormEvent } from 'react'

const emptyForm = { name: '', id: '', major: '', gpa: '', courses: '' }

type Fields = typeof emptyForm

const inputs: { name: keyof Fields, label: string, placeholder: string }[] = [
  { name: 'name', label: 'Full Name', placeholder: 'Enter full name' },
  { name: 'id', label: 'Student ID', placeholder: 'e.g. 2301172' },
  { name: 'major', label: 'Major', placeholder: 'e.g. Computer Science' },
  { name: 'gpa', label: 'GPA', placeholder: '0 to 4.0' },
  { name: 'courses', label: 'Courses', placeholder: 'Web Design, Calculus, Algorithms' },
]

export default function AddStudentForm() {
  const [fields, setFields] = useState<Fields>(emptyForm)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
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
            value={fields[name]}
            onChange={event => setFields({ ...fields, [name]: event.target.value })}
          />
          {name === 'courses' && <small>Optional. Separate course names with commas.</small>}
        </div>
      ))}
      <button className="save-student" type="submit">Save student</button>
    </form>
  )
}
