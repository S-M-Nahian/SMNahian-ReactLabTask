# CampusDesk · React Lab 03

An interactive student dashboard built with React, TypeScript, Vite and custom CSS. The sample data contains six fictional students enrolled across eight courses.

## Run locally

From the repository root, run these commands in PowerShell.

```powershell
Set-Location -LiteralPath 'Lab_Task_03/student-dashboard'
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the navigation links to jump between the overview, student directory and course enrollment.

## How the dashboard works

- `src/data/students.ts` defines the students and their courses. DiceBear generates the avatars locally using Pablo Stanley’s Avataaars.
- `ThemeProvider` supplies light and dark themes. Use the moon or sun button in the header to switch.
- `StudentProvider` loads the class after a 1.5-second delay. It manages the list, search, sorting and favorite IDs. Components read them through `useStudents()`.
- Search matches a name or major. The tab title counts matches and the overview covers the full class.
- Choose **Add student** to register a student. Enter a full name, a unique numeric ID, a major and a GPA from 0 to 4. Courses are optional. Separate them with commas.
- A new student starts with zero credits and a generated avatar. Saving clears the search, resets the form and shows a confirmation for three seconds.
- **Remove student** immediately removes the profile and its favorite status.

## Browser storage

The student list is saved in `localStorage` under `campusdesk.lab03.students` for the current browser and origin. Refreshing keeps additions and removals, including an empty class. Theme, search, sort order and favorites reset on refresh. If storage is unavailable or the saved list is invalid, the page displays a warning. Use fictional data for this exercise.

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
6. Switch themes and open the registration form. Try ID `2301042` and GPA `4.1` to see both errors.
7. Use an unused ID, correct the GPA, complete the other required fields and save. Confirm the new profile appears and stays after a refresh.
8. Remove that profile, refresh again and check the overview totals.
