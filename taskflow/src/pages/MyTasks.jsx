import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import { PriorityBadge } from '../components/Badges.jsx'
import { useTasks } from '../context/TaskContext.jsx'
import { PAGE_SIZE } from '../config.js'

export default function MyTasks() {
  const { tasks, search, setSearch, updateTask, deleteTask } = useTasks()
  const navigate = useNavigate()
  const location = useLocation()
  const [params, setParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const [toDelete, setToDelete] = useState(null)
  const [message, setMessage] = useState(location.state?.message || '')

  const status = params.get('status') || 'All'
  const priority = params.get('priority') || 'All'

  // Show a one-time message (e.g. after editing) and clear router state.
  useEffect(() => {
    if (location.state?.message) navigate(location.pathname + location.search, { replace: true, state: null })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!message) return undefined
    const t = setTimeout(() => setMessage(''), 4000)
    return () => clearTimeout(t)
  }, [message])

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params)
    if (value === 'All') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  // Apply search + filters, newest first.
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return [...tasks]
      .sort((a, b) => b.createdAt - a.createdAt)
      .filter((t) => (status === 'All' || t.status === status) && (priority === 'All' || t.priority === priority))
      .filter((t) => !q || t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q))
  }, [tasks, search, status, priority])

  // Go back to page 1 whenever the filters change.
  useEffect(() => setPage(1), [search, status, priority])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, pageCount)
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
  const filtersActive = search.trim() || status !== 'All' || priority !== 'All'

  const clearFilters = () => {
    setSearch('')
    setParams({}, { replace: true })
  }

  const confirmDelete = () => {
    deleteTask(toDelete.id)
    setMessage(`Task "${toDelete.title}" was deleted.`)
    setToDelete(null)
  }

  return (
    <div className="page">
      <div className="page-head row">
        <div>
          <h1>My Tasks</h1>
          <p>{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} in total</p>
        </div>
        <Link to="/add" className="btn btn-primary"><Icon name="plus" size={16} /> Add Task</Link>
      </div>

      {message && <div className="alert alert-success" role="status"><Icon name="checkCircle" /><span>{message}</span></div>}

      <section className="card">
        <div className="filters">
          <label className="search-box small">
            <Icon name="search" size={16} />
            <input type="search" placeholder="Search by title or description" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search tasks" />
          </label>
          <select value={status} onChange={(e) => setFilter('status', e.target.value)} aria-label="Filter by status">
            <option value="All">All statuses</option>
            <option>Pending</option>
            <option>Completed</option>
          </select>
          <select value={priority} onChange={(e) => setFilter('priority', e.target.value)} aria-label="Filter by priority">
            <option value="All">All priorities</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          {filtersActive && <button className="btn btn-ghost" onClick={clearFilters}>Clear</button>}
        </div>

        {tasks.length === 0 ? (
          <div className="empty">
            <Icon name="clipboard" size={40} />
            <h2>No tasks yet</h2>
            <p>Your task list is empty. Add a task to get started.</p>
            <Link to="/add" className="btn btn-primary"><Icon name="plus" size={16} /> Add your first task</Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty">
            <Icon name="search" size={40} />
            <h2>No matching tasks</h2>
            <p>Try a different search or clear the filters.</p>
            <button className="btn btn-primary" onClick={clearFilters}>Clear filters</button>
          </div>
        ) : (
          <>
            <div className="table-wrap">
              <table className="table stack">
                <thead>
                  <tr><th>#</th><th>Task</th><th>Priority</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {visible.map((t, i) => (
                    <tr key={t.id}>
                      <td data-label="#">{(current - 1) * PAGE_SIZE + i + 1}</td>
                      <td data-label="Task">
                        <div className="strong">{t.title}</div>
                        <div className="desc">{t.description}</div>
                      </td>
                      <td data-label="Priority"><PriorityBadge priority={t.priority} /></td>
                      <td data-label="Status">
                        <select
                          className={`status-select status-${t.status.toLowerCase()}`}
                          value={t.status}
                          onChange={(e) => updateTask(t.id, { status: e.target.value })}
                          aria-label={`Status of ${t.title}`}
                        >
                          <option>Pending</option>
                          <option>Completed</option>
                        </select>
                      </td>
                      <td data-label="Actions">
                        <div className="actions">
                          <button className="action edit" onClick={() => navigate(`/edit/${t.id}`)} aria-label={`Edit ${t.title}`} title="Edit"><Icon name="edit" size={15} /></button>
                          <button className="action delete" onClick={() => setToDelete(t)} aria-label={`Delete ${t.title}`} title="Delete"><Icon name="trash" size={15} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {pageCount > 1 && (
              <nav className="pagination" aria-label="Pagination">
                <button onClick={() => setPage(current - 1)} disabled={current === 1} aria-label="Previous page"><Icon name="left" size={14} /></button>
                {Array.from({ length: pageCount }, (_, n) => (
                  <button key={n} className={current === n + 1 ? 'active' : ''} onClick={() => setPage(n + 1)} aria-current={current === n + 1 ? 'page' : undefined}>{n + 1}</button>
                ))}
                <button onClick={() => setPage(current + 1)} disabled={current === pageCount} aria-label="Next page"><Icon name="right" size={14} /></button>
              </nav>
            )}
          </>
        )}
      </section>

      <ConfirmDialog
        open={!!toDelete}
        title="Delete this task?"
        message={toDelete ? `"${toDelete.title}" will be removed permanently.` : ''}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  )
}
