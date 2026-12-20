import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const TaskContext = createContext(null)

const TASKS_KEY = 'taskflow.tasks'
const DELETED_KEY = 'taskflow.deleted'

// Sample data shown only the very first time the app is opened.
const SEED_TASKS = [
  { id: 's1', title: 'Complete React Project', description: 'Finish all pages and push the code to GitHub.', priority: 'High', status: 'Pending', createdAt: Date.now() - 4000 },
  { id: 's2', title: 'Study for HAT', description: 'Revise core subjects and solve past papers.', priority: 'Medium', status: 'Completed', createdAt: Date.now() - 3000 },
  { id: 's3', title: 'Design Portfolio', description: 'Collect best projects and build a simple portfolio page.', priority: 'Low', status: 'Pending', createdAt: Date.now() - 2000 },
  { id: 's4', title: 'Read a Book', description: 'Read at least 30 pages every evening.', priority: 'Low', status: 'Completed', createdAt: Date.now() - 1000 },
  { id: 's5', title: 'Prepare for Viva', description: 'Be ready to explain every component and hook used.', priority: 'High', status: 'Pending', createdAt: Date.now() },
]

// Read JSON from localStorage safely (falls back if missing or corrupted).
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => load(TASKS_KEY, SEED_TASKS))
  const [deletedCount, setDeletedCount] = useState(() => load(DELETED_KEY, 0))
  const [search, setSearch] = useState('')

  // Persist to localStorage whenever data changes.
  useEffect(() => {
    try { localStorage.setItem(TASKS_KEY, JSON.stringify(tasks)) } catch { /* storage full or blocked */ }
  }, [tasks])
  useEffect(() => {
    try { localStorage.setItem(DELETED_KEY, JSON.stringify(deletedCount)) } catch { /* ignore */ }
  }, [deletedCount])

  const addTask = useCallback((values) => {
    setTasks((prev) => [...prev, { ...values, id: makeId(), createdAt: Date.now() }])
  }, [])

  const updateTask = useCallback((id, values) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...values } : t)))
  }, [])

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
    setDeletedCount((n) => n + 1)
  }, [])

  const getTask = useCallback((id) => tasks.find((t) => t.id === id), [tasks])

  const stats = useMemo(() => {
    const completed = tasks.filter((t) => t.status === 'Completed').length
    return { total: tasks.length, completed, pending: tasks.length - completed, deleted: deletedCount }
  }, [tasks, deletedCount])

  const value = { tasks, stats, search, setSearch, addTask, updateTask, deleteTask, getTask }
  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

export function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTasks must be used inside <TaskProvider>')
  return ctx
}
