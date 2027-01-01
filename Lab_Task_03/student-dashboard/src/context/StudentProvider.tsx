import { useEffect, useState, type ReactNode } from 'react'
import type { SortBy } from '../components/SortControls'
import { students as sampleStudents } from '../data/students'
import { StudentContext, type Student } from './StudentContext'

const storageKey = 'campusdesk.lab03.students'

function isStudent(value: unknown): value is Student {
  if (!value || typeof value !== 'object') return false
  const student = value as Partial<Student>
  return Number.isSafeInteger(student.id) &&
    typeof student.name === 'string' &&
    typeof student.major === 'string' &&
    typeof student.avatar === 'string' &&
    typeof student.gpa === 'number' && student.gpa >= 0 && student.gpa <= 4 &&
    Number.isFinite(student.credits) &&
    Array.isArray(student.courses) &&
    student.courses.every(course =>
      typeof course?.courseName === 'string' && typeof course.color === 'string',
    )
}

function loadStudents(): Student[] {
  const saved = localStorage.getItem(storageKey)
  if (saved === null) return sampleStudents

  const list: unknown = JSON.parse(saved)
  if (!Array.isArray(list) || !list.every(isStudent) ||
    new Set(list.map(student => student.id)).size !== list.length) {
    throw new Error('Invalid saved student list')
  }
  return list
}

export function StudentProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [storageError, setStorageError] = useState(false)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortBy>('default')
  const [favoriteIds, setFavoriteIds] = useState(new Set<number>())

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setStudents(loadStudents())
      } catch {
        setStudents(sampleStudents)
        setStorageError(true)
      }
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (loading || storageError) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(students))
    } catch {
      queueMicrotask(() => setStorageError(true))
    }
  }, [students, loading, storageError])

  function toggleFavorite(id: number) {
    setFavoriteIds(current => {
      const next = new Set(current)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  function addStudent(student: Student) {
    setStudents(current => [...current, student])
    setQuery('')
  }

  function removeStudent(id: number) {
    setStudents(current => current.filter(student => student.id !== id))
    setFavoriteIds(current => {
      const next = new Set(current)
      next.delete(id)
      return next
    })
  }

  return (
    <StudentContext.Provider
      value={{
        students, loading, query, setQuery, sortBy, setSortBy,
        favoriteIds, toggleFavorite, addStudent, removeStudent,
      }}
    >
      {storageError && (
        <p className="container storage-warning" role="alert">
          Student storage is unavailable. Changes will only last until you reload this page.
        </p>
      )}
      {children}
    </StudentContext.Provider>
  )
}
