# CampusDesk · React Lab 01

A static student dashboard built with React, TypeScript, Vite and custom CSS. The sample data contains six fictional students enrolled across eight courses.

## Run locally

From the repository root, run these commands in PowerShell.

```powershell
Set-Location -LiteralPath 'ReactJS Lab Tasks/Lab_Task_01/student-dashboard'
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the navigation links to jump between the overview, student directory and course enrollment.

## How the dashboard works

- `src/data/students.ts` defines the students and their courses. DiceBear generates the avatars locally using Pablo Stanley’s Avataaars.
- `App.tsx` calculates the average GPA, number of students and enrollment by course.
- `DashboardHeader` receives the title, tagline and semester.
- `StudentCard` displays each student’s profile and uses `CourseTag` for enrolled courses.
- `StatBadge` shows summary figures and individual GPA and credit values.
- `index.css` defines the design variables. `App.css` applies them to the layout and components.

Each component uses a PropTypes schema to infer its TypeScript props. Development builds call `checkPropTypes` explicitly for runtime feedback in React 19.

## Verify

```powershell
npm run lint
npm run build
npm run preview
```

With the sample data, the overview should show 6 students, an average GPA of 3.81 and 8 active courses. The directory uses one column on phones, two on tablets and three on wide screens.
