import { createContext, useContext } from 'react'
import type { SortBy } from '../components/SortControls'
import type { students } from '../data/students'

export type Student = (typeof students)[number]

type StudentState = {
  students: Student[]
  loading: boolean
  query: string
  setQuery: (query: string) => void
  sortBy: SortBy
  setSortBy: (sort: SortBy) => void
  favoriteIds: ReadonlySet<number>
  toggleFavorite: (id: number) => void
  addStudent: (student: Student) => void
  removeStudent: (id: number) => void
}

export const StudentContext = createContext<StudentState | null>(null)

export function useStudents() {
  const context = useContext(StudentContext)
  if (!context) throw new Error('useStudents requires StudentProvider')
  return context
}
