# Assignment Hub

A responsive dashboard for a student-assignment system with two roles: **Student** and **Admin (Professor)**. Built with React (Vite) and Tailwind CSS. There is no backend: all data lives in `localStorage` and survives a page refresh.

## Features

**Login and roles**
- Mock login with seeded users (2 admins, 5 students). No password.
- Header user switcher to jump between users without logging out.
- Every user sees only their own data.

**Student**
- List of assigned work: title, description, due date, status, Drive link.
- Two-step submission: "Yes, I have submitted" then a final confirmation dialog, then the status becomes Submitted.
- Overall progress indicator (for example "3 of 5 submitted").

**Admin**
- Create, edit and delete assignments, each with a Drive link.
- Assign to all students or to selected students.
- Per-student status (submitted / not submitted) and a class completion progress bar for every assignment.
- Only assignments the admin created are visible.

**General**
- Responsive on mobile and desktop.
- Loading, empty and error states.
- Bonus: search, status filter, sorting, overdue highlighting, dark mode, small animations, keyboard and screen-reader support.

## Tech stack

- React 18+ with hooks (`useState`, `useEffect`, `useMemo`, `useCallback`, `useId`)
- Context API for shared state (no extra state library)
- Tailwind CSS v4
- Vite
- `localStorage` as the persistence layer

## Setup

Requirements: Node.js 18 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

Open the URL printed by Vite (usually http://localhost:5173).

### Demo users

| Role    | Name                  |
| ------- | --------------------- |
| Admin   | Prof. Meera Kulkarni  |
| Admin   | Prof. Rohan Deshmukh  |
| Student | Aarav Sharma          |
| Student | Isha Patil            |
| Student | Kabir Joshi           |
| Student | Sneha Nair            |
| Student | Vihaan Rao            |

### Resetting data

All keys are prefixed with `sas:`. To restore the seed data, open DevTools, go to Application, then Local Storage, and delete the keys starting with `sas:`, then refresh. Or run this in the console:

```js
Object.keys(localStorage)
  .filter((k) => k.startsWith("sas:"))
  .forEach((k) => localStorage.removeItem(k));
```

## Folder structure

```
src/
├── components/
│   ├── common/            Reusable, role-agnostic UI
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
│   │   ├── Header.jsx         Brand, role badge, user switcher, logout
│   │   └── Layout.jsx         Page shell, skip link, global error banner
│   ├── student/
│   │   ├── AssignmentCard.jsx
│   │   └── SubmitConfirmModal.jsx
│   └── admin/
│       ├── AssignmentForm.jsx     Create / edit modal form
│       ├── AssignmentRow.jsx      Assignment summary + progress + expandable list
│       └── StudentStatusList.jsx  Per-student submitted / not submitted
├── context/
│   ├── AuthContext.jsx    Users, current session, login / logout
│   ├── DataContext.jsx    Assignments, submissions, CRUD, stats
│   └── ThemeContext.jsx   Light / dark theme
├── data/
│   └── seed.js            Seeded users, assignments, submissions
├── hooks/
│   └── useLocalStorage.js State that syncs to localStorage
├── pages/
│   ├── LoginPage.jsx
│   ├── StudentDashboard.jsx
│   └── AdminDashboard.jsx
├── utils/
│   ├── assignment.js      isAssignedTo, getAssignedStudents, makeId
│   ├── date.js            formatDate, isOverdue, daysUntil
│   ├── filters.js         Search and sort helpers
│   └── storage.js         Safe localStorage read / write
├── App.jsx                Chooses Login / Student / Admin view
├── index.css              Tailwind import, dark palette, animations
└── main.jsx               Providers + render
```

## Component architecture

### Provider tree

```
ThemeProvider
└── AuthProvider
    └── DataProvider
        └── App
            ├── LoginPage                       (no user)
            └── Layout                          (user logged in)
                ├── Header
                └── StudentDashboard | AdminDashboard
```

`DataProvider` sits inside `AuthProvider` because it needs the list of users (to know which students exist).

### Layers

1. **Pages** (`pages/`) own screen-level state: modal open/closed, current filters, which item is being edited or deleted. They read data from context and pass plain props down.
2. **Feature components** (`student/`, `admin/`) render one concept each (a card, a row, a form). They receive data and callbacks through props. The exception is `AssignmentRow`, which reads class stats from `DataContext` itself so it stays live when a student submits.
3. **Common components** (`common/`) know nothing about assignments. They can be reused anywhere.
4. **Context** holds the shared state and exposes selectors and actions. Components never touch `localStorage` directly.
5. **Utils and hooks** hold pure logic (date math, filtering, storage), so it is easy to test.

### Student submit flow

```
AssignmentCard                 StudentDashboard                 SubmitConfirmModal
"Yes, I have submitted" ─────► setPendingAssignment(a) ───────► dialog opens
                                                                  │ Confirm
                               submitAssignment(id, userId) ◄─────┘
                               setPendingAssignment(null)
```

Step one is the button on the card. Step two is the final dialog. Only after Confirm does `DataContext` write the submission.

### Context API surface

`AuthContext`: `users`, `currentUser`, `login(id)`, `logout()`

`DataContext`:

| Kind      | Members                                                                      |
| --------- | ---------------------------------------------------------------------------- |
| State     | `assignments`, `submissions`, `students`, `loading`, `error`, `retry()`      |
| Selectors | `getStudentAssignments`, `getAdminAssignments`, `isSubmitted`, `getAssignmentStats` |
| Actions   | `createAssignment`, `updateAssignment`, `deleteAssignment`, `submitAssignment` |

`getAssignmentStats(assignment)` returns `{ rows, submittedCount, total, percent }`, where each row is `{ student, submitted, submittedAt }`.

## Data model

```js
User        { id, name, email, role: "admin" | "student" }

Assignment  {
  id, title, description,
  dueDate,                 // "YYYY-MM-DD"
  driveLink,
  createdBy,               // admin user id
  assignedTo,              // "all" | [studentId, ...]
  createdAt
}

Submission  { assignmentId, studentId, submittedAt }
```

localStorage keys: `sas:users`, `sas:assignments`, `sas:submissions`, `sas:session`, `sas:theme`.

## Key design decisions

**Submissions are a separate list, not a field on the assignment.**
An assignment can go to many students, and each has their own status. One record per (assignment, student) makes the student view a simple lookup and the admin view a simple count. Status is derived ("does a record exist?") so it can never get out of sync.

**`assignedTo` is `"all"` or an array of ids.**
"All students" stays correct if a student is added later. Selected students are stored explicitly. One helper, `isAssignedTo`, is the single source of truth for who can see what.

**Data isolation by selector, not by UI.**
Students only get `getStudentAssignments(userId)`. Admins only get `getAdminAssignments(userId)` (filtered by `createdBy`). Pages never receive the full list, so there is nothing to accidentally render.

**Class completion counts only currently assigned students.**
If an admin changes the audience, stats are recomputed from the current list. Deleting an assignment also removes its submissions, so no orphan data remains.

**Double-submit is blocked in the data layer.**
`submitAssignment` ignores a second call for the same pair, no matter what the UI does.

**Overdue is derived, never stored.**
An assignment is overdue if its due date has passed (end of that day) and it is not submitted. Student cards and admin rows turn red. Because it is computed on render, it is always correct.

**Persistence through one small hook.**
`useLocalStorage` hydrates state from storage and writes on change. `storage.js` wraps every call in try/catch, so corrupted JSON or blocked storage falls back to defaults instead of crashing the app.

**Simulated loading and error states.**
`DataProvider` waits briefly before showing data and checks that storage really works. If it does not, a banner with a "Try again" button appears. This gives the loading and error UI real code paths without a backend.

**Native `<dialog>` for modals.**
The browser supplies focus trapping, Esc to close and top-layer rendering. The component only syncs the `open` prop, handles backdrop click, and the form remounts each time it opens so fields are always fresh.

**No router.**
There are only three screens and the view depends on the logged-in role, so `App.jsx` renders by role. Adding React Router later would be simple.

**Dark mode by overriding color variables.**
Tailwind v4 exposes its palette as CSS variables. Instead of adding `dark:` classes to every component, `index.css` flips the slate scale and tints the status colors under `.dark`. Components stay clean. A small inline script in `index.html` applies the saved theme before first paint to avoid a white flash. First visit follows the OS preference.

**Accessibility.**
Labeled inputs and selects, `role="progressbar"` with values, `aria-expanded` on the expandable list, `aria-live` result counts, `role="alert"` for errors, a skip-to-content link, visible focus rings, descriptive `aria-label`s on icon-like actions, and `prefers-reduced-motion` support.

**Context API instead of a state library.**
State is small and shared by only two providers. Memoized values and callbacks keep re-renders under control.

## Possible next steps

- Real authentication and a backend API (swap `useLocalStorage` calls inside `DataContext`; components stay unchanged)
- File upload instead of an external Drive link
- Email or in-app reminders for upcoming due dates
- Pagination for large classes
- End-to-end tests with Playwright