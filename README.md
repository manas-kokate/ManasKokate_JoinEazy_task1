# Assignment Hub

A small dashboard where professors hand out assignments and students keep track of what they've turned in. It has two roles, Student and Admin (Professor), and everything runs in the browser. There's no backend. Data is saved in `localStorage`, so it's still there after a refresh.

I built it with React (Vite) and Tailwind CSS as a take-home project, and tried to keep the code easy to read and easy to explain.

## What it does

**Logging in.** There's no real auth. You pick one of the seeded users (2 professors, 5 students) and you're in. A dropdown in the header lets you jump between users without logging out, which makes testing much faster. Each person only ever sees their own data.

**As a student you can:**
- See every assignment given to you, with its title, description, due date, status and Drive link.
- Mark something as submitted. This takes two steps on purpose: click "Yes, I have submitted", then confirm in a final dialog. Only then does the status change.
- Check your overall progress at a glance, like "3 of 5 submitted".

**As a professor you can:**
- Create, edit and delete assignments, each with a Drive link for the actual submission.
- Send an assignment to the whole class or to a hand-picked group.
- See, for each assignment you created, which students have submitted and which haven't, plus a progress bar showing how far along the class is.
- Only see your own assignments. Another professor's work stays out of sight.

**Extras I added:** search, status filters, sorting, overdue highlighting, dark mode, a few small animations, and keyboard and screen-reader support. The app also has proper loading, empty and error states.

## Tech stack

- React with hooks
- Context API for shared state (no extra state library needed)
- Tailwind CSS v4
- Vite
- `localStorage` for saving data

## Getting started

You'll need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

Other commands:

```bash
npm run build     # production build
npm run preview   # preview the production build locally
```

### Demo users

| Role    | Name                 |
| ------- | -------------------- |
| Admin   | Prof. Meera Kulkarni |
| Admin   | Prof. Rohan Deshmukh |
| Student | Aarav Sharma         |
| Student | Isha Patil           |
| Student | Kabir Joshi          |
| Student | Sneha Nair           |
| Student | Vihaan Rao           |

The seed data uses dates relative to today, so there's always something overdue and something upcoming to look at. Kabir is a good student to try first, since he has an overdue assignment.

### Starting fresh

Everything the app saves uses keys that start with `sas:`. To go back to the original seed data, paste this in the browser console and refresh:

```js
Object.keys(localStorage)
  .filter((k) => k.startsWith("sas:"))
  .forEach((k) => localStorage.removeItem(k));
```

## How the code is organized

```
src/
├── components/
│   ├── common/        Reusable UI that knows nothing about assignments
│   │   ├── Button.jsx
│   │   ├── EmptyState.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── FilterBar.jsx
│   │   ├── Modal.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── Spinner.jsx
│   │   ├── StatusBadge.jsx
│   │   └── ThemeToggle.jsx
│   ├── layout/
│   │   ├── Header.jsx     Brand, role badge, user switcher, logout
│   │   └── Layout.jsx     Page shell, skip link, global error banner
│   ├── student/
│   │   ├── AssignmentCard.jsx
│   │   └── SubmitConfirmModal.jsx
│   └── admin/
│       ├── AssignmentForm.jsx      Create and edit form (in a modal)
│       ├── AssignmentRow.jsx       One assignment, its progress, and the student list
│       └── StudentStatusList.jsx   Who has and hasn't submitted
├── context/
│   ├── AuthContext.jsx    Users, who's logged in, login and logout
│   ├── DataContext.jsx    Assignments, submissions, CRUD and stats
│   └── ThemeContext.jsx   Light and dark mode
├── data/
│   └── seed.js            The starting users, assignments and submissions
├── hooks/
│   └── useLocalStorage.js State that saves itself to localStorage
├── pages/
│   ├── LoginPage.jsx
│   ├── StudentDashboard.jsx
│   └── AdminDashboard.jsx
├── utils/
│   ├── assignment.js      Who is an assignment assigned to, id generation
│   ├── date.js            Formatting dates, checking if overdue
│   ├── filters.js         Search and sort helpers
│   └── storage.js         Safe localStorage reading and writing
├── App.jsx                Picks the right screen for the current user
├── index.css              Tailwind, dark palette, animations
└── main.jsx               Wraps the app in providers and renders it
```

## How the components fit together

The providers are nested like this:

```
ThemeProvider
└── AuthProvider
    └── DataProvider
        └── App
            ├── LoginPage                    (nobody logged in)
            └── Layout                       (someone logged in)
                ├── Header
                └── StudentDashboard or AdminDashboard
```

`DataProvider` lives inside `AuthProvider` because it needs the list of users to know which students exist.

I think of the code in layers:

1. **Pages** own the state for one screen: which modal is open, what's typed in the search box, which assignment is being edited. They pull data from context and hand plain props down.
2. **Feature components** (the `student` and `admin` folders) each draw one thing, like a card or a row or a form. The one exception is `AssignmentRow`, which asks `DataContext` for its own stats so the numbers update the moment a student submits.
3. **Common components** are generic building blocks. You could drop them into any other project.
4. **Context** holds the shared data and offers selectors and actions. Components never touch `localStorage` directly.
5. **Utils and hooks** hold the plain logic (dates, filtering, storage), which keeps it easy to test.

### What happens when a student submits

```
AssignmentCard                StudentDashboard                 SubmitConfirmModal
"Yes, I have submitted" ────► remember this assignment ──────► dialog opens
                                                                  │ Confirm
                              submitAssignment(id, userId) ◄──────┘
                              forget the assignment, close dialog
```

The first step is the button on the card and the second is the dialog. The submission is only written to storage after the confirm click.

### What the contexts give you

`AuthContext` exposes `users`, `currentUser`, `login(id)` and `logout()`.

`DataContext` exposes:

| What      | Members                                                                             |
| --------- | ----------------------------------------------------------------------------------- |
| State     | `assignments`, `submissions`, `students`, `loading`, `error`, `retry()`             |
| Selectors | `getStudentAssignments`, `getAdminAssignments`, `isSubmitted`, `getAssignmentStats` |
| Actions   | `createAssignment`, `updateAssignment`, `deleteAssignment`, `submitAssignment`      |

`getAssignmentStats(assignment)` gives back `{ rows, submittedCount, total, percent }`, where each row looks like `{ student, submitted, submittedAt }`.

## The data

```js
User        { id, name, email, role: "admin" | "student" }

Assignment  {
  id, title, description,
  dueDate,                 // "YYYY-MM-DD"
  driveLink,
  createdBy,               // the admin's user id
  assignedTo,              // "all" or [studentId, ...]
  createdAt
}

Submission  { assignmentId, studentId, submittedAt }
```

Saved under these keys: `sas:users`, `sas:assignments`, `sas:submissions`, `sas:session`, `sas:theme`.

## Decisions worth explaining

**Submissions are their own list.** One assignment can go to many students, and each student has their own status. So instead of storing a status on the assignment, I store one small record per student who submitted. A student's view becomes a simple lookup, and the professor's view is just a count. Status is worked out from whether a record exists, so it can't drift out of sync.

**`assignedTo` is either `"all"` or a list of ids.** Using `"all"` means a new student added later is automatically included. A hand-picked group is stored explicitly. A single helper, `isAssignedTo`, is the one place that decides who gets to see an assignment.

**Privacy is enforced where the data is read, not just in the UI.** Students only ever get `getStudentAssignments(userId)`, and professors only get `getAdminAssignments(userId)`, which filters by `createdBy`. The pages never receive the full list, so there's nothing to leak by accident.

**Class progress only counts students who are currently assigned.** If a professor changes the audience, the numbers are recalculated from the new list. Deleting an assignment also deletes its submissions, so nothing is left behind.

**Double submits are blocked in the data layer.** Even if the UI somehow fires twice, `submitAssignment` ignores the second call for the same student and assignment.

**Overdue is calculated, never stored.** An assignment counts as overdue when its due date (through the end of that day) has passed and it hasn't been submitted. Since it's computed on every render, it's always right.

**Saving is handled by one small hook.** `useLocalStorage` loads the saved value on start and writes it back on every change. Every storage call is wrapped in try/catch, so corrupted data or blocked storage falls back to defaults instead of breaking the app.

**Loading and error states are real code paths.** With no backend, there's nothing to wait for, so `DataProvider` adds a short delay and checks that storage actually works. If it doesn't, a banner appears with a "Try again" button. It's a small simulation, but the UI for it is the same as it would be with a real API.

**Modals use the native `<dialog>` element.** The browser gives us focus trapping, Esc to close and proper layering for free. The modal component just keeps the element in sync with its `open` prop. The form inside remounts each time it opens, so old input never lingers.

**No router.** There are only three screens, and which one you see depends on who's logged in, so `App.jsx` simply picks one. React Router could be added later without much trouble.

**Dark mode works by changing colors, not by editing components.** Tailwind v4 exposes its palette as CSS variables, so `index.css` flips the gray scale and tints the status colors when the `dark` class is on the page. Components don't need any `dark:` classes. A tiny script in `index.html` applies the saved theme before the first paint so there's no white flash, and a first-time visitor gets whatever their operating system prefers.

**Accessibility was part of the build, not an afterthought.** Inputs and selects have labels, progress bars expose their values to screen readers, the expandable student list announces whether it's open, error messages use `role="alert"`, there's a skip-to-content link, focus rings are always visible, and animations are turned off for anyone who prefers reduced motion.

**Context instead of a state library.** The shared state is small and lives in just two providers. Memoized values and callbacks keep re-renders in check, so something heavier like Redux didn't seem worth it.

## Where this could go next

- Real login and a backend. The only code that would change is inside `DataContext`, where the `useLocalStorage` calls live. The components wouldn't need to change.
- File uploads instead of an external Drive link.
- Reminders for upcoming due dates.
- Pagination for big classes.
- End-to-end tests with Playwright.