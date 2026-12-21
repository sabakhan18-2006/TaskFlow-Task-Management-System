# TaskFlow – Task Management Web Application

## About the Project

TaskFlow is a modern, responsive, and user-friendly Task Management Web Application developed using React JS for a university Web Technology project.

It helps users organize their daily activities, manage tasks efficiently, and track their progress through a simple and interactive interface.

The application allows users to create, update, delete, search, and filter tasks. Task data is stored in the browser using LocalStorage, so no separate backend database is required.

## Technologies Used

- React JS
- JavaScript (JSX)
- HTML5
- CSS3
- Node.js
- Vite
- React Router DOM
- LocalStorage

## Features

### Dashboard

Displays a welcome section, task statistics, progress overview, and recent tasks.

### My Tasks

Shows all tasks with options to edit, delete, search, filter, and update their status.

### Add Task

Allows users to create new tasks by entering a title, description, priority, and status.

### About

Provides information about TaskFlow, its purpose, features, and technologies used.

### Contact

Includes a contact form for user messages and inquiries.

### Task Management

Helps users organize activities, manage priorities, and monitor task completion.

### Search and Filter Tasks

Allows users to quickly find tasks and filter them according to their status or other available options.

### Local Storage

Automatically saves task information in the browser and keeps data available after refreshing the page.

### Responsive Design

Provides a clean and user-friendly interface across desktop, tablet, and mobile devices.

## Project Structure

```text
taskflow/
│
├── .vscode/
│   └── launch.json
│
├── public/
│
├── src/
│   ├── components/
│   ├── content/
│   ├── pages/
│   ├── App.css
│   ├── App.jsx
│   ├── config.js
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/sabakhan18-2006/TaskFlow-Task-Management-System.git
```

### 2. Open the Project Folder

```bash
cd TaskFlow-Task-Management-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Open the localhost URL displayed in your terminal browser.

## Production Build

To create an optimized production build of the application, run:

```bash
npm run build
```

To preview the production build locally, run:

```bash
npm run preview
```

The production-ready files are generated inside the `dist` folder.

## Data Storage

TaskFlow uses browser LocalStorage to store task information. The application saves tasks locally, allowing users to access their saved tasks even after refreshing the browser.

## Author

**Saba Khan**

## Project Information

- **Project Name:** TaskFlow
- **Subject:** Web Technology
- **Project Type:** University Semester Project
- **Frontend:** React JS
- **Development Tool:** Visual Studio Code
- **Storage:** Browser LocalStorage

## GitHub Repository

[TaskFlow – Task Management System](https://github.com/sabakhan18-2006/TaskFlow-Task-Management-System)

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Add Task
![Add Task](screenshots/add-task.png)

### My Tasks
![My Tasks](screenshots/my-tasks.png)

### About
![About](screenshots/about.png)

### Contact
![Contact](screenshots/contact.png)
