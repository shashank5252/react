# StudentBook

A simple student CRUD project built with React, Vite, React Router, and plain CSS. Student details are stored in the browser's `localStorage`; no backend or database is required.

## Run the project

Use Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Features

- Separate student list, add, and edit pages with navigation.
- Add students with their name, roll number, email, course, and year.
- View all student details and search the directory.
- Edit a student or cancel an edit.
- Delete a student after confirmation.
- Keep records after refreshing or closing the browser.
- Require all fields and prevent duplicate roll numbers.
- Use the app on desktop or mobile.

## How it works

- `src/App.jsx` defines the routes, navigation, and shared student state.
- `src/pages/StudentList.jsx` lists, searches, and deletes students at `/`.
- `src/pages/AddStudent.jsx` creates students at `/students/add`.
- `src/pages/EditStudent.jsx` edits a student at `/students/:id/edit`.
- `src/components/StudentForm.jsx` shares the form and validation between add and edit pages.
- `src/storage.js` reads and writes the student array as JSON under the `studentbook-students` localStorage key.
- `src/index.css` contains the styling and responsive layouts.
- `src/main.jsx` renders the React app inside `BrowserRouter`.

Saving or cancelling returns to the student list. Edit links work after a refresh because the student is loaded from localStorage using the ID in the URL. Missing student IDs and unknown URLs display a helpful not-found page.

Data belongs to this browser and site address. It does not sync between devices. Clearing site data removes the records. Use fictional student details for this learning project.

## Production build

```sh
npm run build
npm run preview
```

Vite generates the production files in `dist/`.

When deploying to a static host, configure it to serve `index.html` for application routes so direct visits to add/edit pages work. Vite's development and preview servers already handle this.
