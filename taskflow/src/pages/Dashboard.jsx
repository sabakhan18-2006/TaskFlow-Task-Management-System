import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatCard from '../components/StatCard.jsx'
import BannerArt from '../components/BannerArt.jsx'
import { PriorityBadge, StatusBadge } from '../components/Badges.jsx'
import { useTasks } from '../context/TaskContext.jsx'
import { USER_NAME } from '../config.js'

export default function Dashboard() {
  const { tasks, stats } = useTasks()
  const navigate = useNavigate()
  const recent = [...tasks].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5)
  const firstName = USER_NAME.split(' ')[0]

  return (
    <div className="page">
      <section className="banner">
        <div className="banner-text">
          <p className="banner-hello">Welcome back, {firstName}</p>
          <h1>Stay Productive!</h1>
          <p>Organize your tasks and get more done.</p>
          <button className="btn btn-primary" onClick={() => navigate('/add')}>
            <Icon name="plus" size={16} /> Add New Task
          </button>
        </div>
        <BannerArt />
      </section>

      <section className="stats" aria-label="Task statistics">
        <StatCard icon="checkCircle" value={stats.total} label="Total Tasks" tone="blue" />
        <StatCard icon="check" value={stats.completed} label="Completed" tone="green" />
        <StatCard icon="clock" value={stats.pending} label="Pending" tone="orange" />
        <StatCard icon="trash" value={stats.deleted} label="Deleted" tone="red" />
      </section>

      <section className="card">
        <div className="card-head">
          <h2>Recent Tasks</h2>
          <Link to="/tasks" className="link">View all</Link>
        </div>
        {recent.length === 0 ? (
          <div className="empty">
            <p>No tasks yet. Add your first task to see it here.</p>
            <Link className="btn btn-primary" to="/add"><Icon name="plus" size={16} /> Add Task</Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table stack">
              <thead>
                <tr><th>#</th><th>Task Title</th><th>Status</th><th>Priority</th></tr>
              </thead>
              <tbody>
                {recent.map((t, i) => (
                  <tr key={t.id}>
                    <td data-label="#">{i + 1}</td>
                    <td data-label="Task" className="strong">{t.title}</td>
                    <td data-label="Status"><StatusBadge status={t.status} /></td>
                    <td data-label="Priority"><PriorityBadge priority={t.priority} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
