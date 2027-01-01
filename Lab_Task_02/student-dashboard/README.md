# CampusDesk · React Lab 02

An interactive student dashboard built with React, TypeScript, Vite and custom CSS. The sample data contains six fictional students enrolled across eight courses.

## Run locally

From the repository root, run these commands in PowerShell.

```powershell
Set-Location -LiteralPath 'Lab_Task_02/student-dashboard'
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the navigation links to jump between the overview, student directory and course enrollment.

## How the dashboard works

- `src/data/students.ts` defines the students and their courses. DiceBear generates the avatars locally using Pablo Stanley’s Avataaars.
- `App.tsx` simulates a 1.5-second fetch with a timer and cleans it up on unmount. The overview and enrollment totals cover all students.
- `SearchBar` filters the directory by name or major. The tab title shows the number of matches.
- `SortControls` selects the original order, alphabetical order or highest GPA first.
- `StudentCard` toggles a favorite and reports the change to `App`. The selected IDs keep the hearts and the `DashboardHeader` count in sync across searches and sorts. Refreshing the page clears favorites.
- `StatBadge` shows summary figures and individual GPA and credit values.
- `index.css` defines the design variables. `App.css` applies them to the layout and components.

The components use TypeScript props and PropTypes schemas. Development builds call `checkPropTypes` explicitly for runtime feedback in React 19.

## Verify

```powershell
npm run lint
npm run build
npm run preview
```

With the sample data, the overview should show 6 students, an average GPA of 3.81 and 8 active courses. The directory uses one column on phones, two on tablets and three on wide screens.

To check the interactive features, wait for the spinner to disappear, then follow these steps.

1. Search for `computer science`. The tab title should show 2 students.
2. Favorite Nadia and sort by GPA. Sara should appear first and Nadia should keep her heart.
3. Search for `Arif`. The title should show 1 student and the header should still show 1 favorite.
4. Search for `xyz` to check the empty result and a count of 0 in the title.
5. Clear the search. Name order should start with Arif. Default order should start with Nadia.
