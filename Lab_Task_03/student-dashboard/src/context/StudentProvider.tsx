import { useEffect, useState, type ReactNode } from 'react'
import type { SortBy } from '../components/SortControls'
import { students as sampleStudents } from '../data/students'
import { StudentContext, type Student } from './StudentContext'

export function StudentProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortBy>('default')
  const [favoriteIds, setFavoriteIds] = useState(new Set<number>())

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(sampleStudents)
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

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
      {children}
    </StudentContext.Provider>
  )
}
