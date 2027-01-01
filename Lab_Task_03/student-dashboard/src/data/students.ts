import { createAvatar } from '@dicebear/core'
import * as avataaars from '@dicebear/avataaars'

export function avatar(seed: string, background = 'e8e0ff', options: avataaars.Options = {}) {
  return createAvatar(avataaars, {
    seed,
    backgroundColor: [background],
    topProbability: 100,
    accessoriesProbability: 0,
    facialHairProbability: 0,
    hairColor: ['2c2020'],
    skinColor: ['edb98a'],
    eyebrows: ['defaultNatural'],
    eyes: ['default'],
    mouth: ['smile'],
    clothing: ['shirtCrewNeck'],
    ...options,
  }).toDataUri()
}

const web = { courseName: 'Web Design', color: 'purple' }
const data = { courseName: 'Data Structures', color: 'blue' }
const math = { courseName: 'Calculus', color: 'green' }
const circuits = { courseName: 'Circuits', color: 'amber' }
const physics = { courseName: 'Physics', color: 'blue' }
const design = { courseName: 'Typography', color: 'rose' }
const ux = { courseName: 'UX Design', color: 'green' }
const code = { courseName: 'Algorithms', color: 'amber' }

export const students = [
  {
    name: 'Nadia Rahman',
    id: 2301042,
    avatar: avatar('Nadia', 'e8e0ff', { top: ['bob'], clothesColor: ['6954ce'] }),
    major: 'Computer Science',
    gpa: 3.92,
    credits: 96,
    courses: [data, web, math],
  },
  {
    name: 'Arif Hasan',
    id: 2301056,
    avatar: avatar('Arif', 'd2ebff', {
      top: ['shortWaved'], clothesColor: ['286eaf'],
      accessoriesProbability: 100, accessories: ['prescription02'],
    }),
    major: 'Electrical Engineering',
    gpa: 3.76,
    credits: 84,
    courses: [circuits, physics, math],
  },
  {
    name: 'Maya Chowdhury',
    id: 2301081,
    avatar: avatar('Maya', 'ffe5d2', {
      top: ['hijab'], hatColor: ['bb5372'], clothesColor: ['5c304a'],
    }),
    major: 'Visual Communication',
    gpa: 3.88,
    credits: 90,
    courses: [ux, design, web],
  },
  {
    name: 'Rafi Ahmed',
    id: 2301118,
    avatar: avatar('Rafi', 'cef2e6', {
      top: ['shortCurly'], skinColor: ['d08b5b'], clothesColor: ['166d66'],
    }),
    major: 'Software Engineering',
    gpa: 3.65,
    credits: 78,
    courses: [code, data, web],
  },
  {
    name: 'Sara Akter',
    id: 2301139,
    avatar: avatar('Sara', 'ffdfeb', {
      top: ['bun'], clothesColor: ['ba4579'],
      accessoriesProbability: 100, accessories: ['round'],
    }),
    major: 'Computer Science',
    gpa: 3.95,
    credits: 102,
    courses: [data, math, code],
  },
  {
    name: 'Zayan Karim',
    id: 2301164,
    avatar: avatar('Zayan', 'ffedc4', {
      top: ['shortFlat'], clothing: ['hoodie'], clothesColor: ['425586'],
    }),
    major: 'Visual Communication',
    gpa: 3.70,
    credits: 81,
    courses: [design, web, ux],
  },
]
