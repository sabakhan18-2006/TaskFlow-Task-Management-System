import { useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'
import { useTasks } from '../context/TaskContext.jsx'

// Top bar: mobile menu button, global task search, pending-task bell.
export default function Header({ onMenu }) {
  const { search, setSearch, stats } = useTasks()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    setSearch(e.target.value)
    navigate('/tasks') // searching always shows results on My Tasks
  }

  return (
    <header className="header">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu">
        <Icon name="menu" />
      </button>
      <label className="search-box">
        <Icon name="search" size={17} />
        <input
          type="search"
          placeholder="Search tasks..."
          value={search}
          onChange={handleSearch}
          aria-label="Search tasks"
        />
      </label>
      <button
        className="icon-btn bell"
        onClick={() => navigate('/tasks?status=Pending')}
        aria-label={`${stats.pending} pending tasks`}
        title="View pending tasks"
      >
        <Icon name="bell" />
        {stats.pending > 0 && <span className="bell-badge">{stats.pending}</span>}
      </button>
    </header>
  )
}
