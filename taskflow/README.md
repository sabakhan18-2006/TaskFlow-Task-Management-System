# TaskFlow – Task Management Web Application

TaskFlow is a task manager built with **React (JavaScript + JSX)**, **React Router DOM**, **Vite** and plain **CSS3**.
It was created for a university Web Technology project. All data is saved in the browser with **localStorage**, so no backend is needed.

## Features

- **Dashboard** – welcome banner, live counts (total, completed, pending, deleted) and recent tasks
- **Add Task** – title, description, priority (High/Medium/Low) and status (Pending/Completed) with validation and a success message
- **My Tasks** – list, edit, delete (with confirmation), change status inline, search, filter by status and priority, pagination, empty states
- **About** and **Contact** pages (the contact form is validated and shows a success message)
- Fixed left sidebar, light/dark theme toggle, responsive layout for desktop, tablet and mobile
- Tasks stay saved after refreshing the browser

## Tech stack

React 18 · React Router DOM 6 · Vite 5 · CSS3 · localStorage

## Getting started

Requirements: [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Project structure

```
src/
  components/   Sidebar, Header, StatCard, TaskForm, ConfirmDialog, Badges, Icon, BannerArt
  context/      TaskContext.jsx  (task state + localStorage persistence)
  pages/        Dashboard, AddTask, EditTask, MyTasks, About, Contact
  App.jsx       layout and routes
  App.css       component and page styles
  index.css     theme variables and base styles
  main.jsx      entry point
  config.js     app name, user name shown in the sidebar, page size
```

## How the code works

- `TaskContext` keeps the task list with `useState`, saves it with `useEffect`, and exposes `addTask`, `updateTask` and `deleteTask`. Dashboard counts are calculated from the list with `useMemo`, so they update automatically.
- `TaskForm` is reused by the Add Task and Edit Task pages.
- Filters on My Tasks use URL query parameters (for example `/tasks?status=Pending`), so the header bell can link straight to pending tasks.

## Personalising

Open `src/config.js` and change `USER_NAME` to your own name. It appears in the sidebar and the dashboard greeting.

## Manual test checklist

1. Add a task – the success message appears and the Dashboard totals go up.
2. Edit a task – changes show in My Tasks and the Dashboard.
3. Change a status from the dropdown – Completed and Pending counts update.
4. Delete a task – a confirmation appears; the Deleted count goes up.
5. Refresh the browser – tasks are still there.
6. Try empty or invalid forms – error messages appear.
7. Narrow the browser window – the sidebar becomes a menu button and tables become cards.

## Upload to GitHub

```bash
git init
git add .
git commit -m "Initial commit: TaskFlow React app"
git branch -M main
git remote add origin https://github.com/<your-username>/taskflow.git
git push -u origin main
```
