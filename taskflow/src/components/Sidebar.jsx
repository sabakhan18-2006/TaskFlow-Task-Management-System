import { NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'
import { APP_NAME, USER_NAME } from '../config.js'

const links = [
  { to: '/', label: 'Dashboard', icon: 'home', end: true },
  { to: '/add', label: 'Add Task', icon: 'plus' },
  { to: '/tasks', label: 'My Tasks', icon: 'list' },
  { to: '/about', label: 'About', icon: 'info' },
  { to: '/contact', label: 'Contact', icon: 'mail' },
]

// Fixed left navigation: logo on top, links in the middle, theme + profile at the bottom.
export default function Sidebar({ open, onClose, theme, onToggleTheme }) {
  const initials = USER_NAME.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()

  return (
    <>
      <div className={`sidebar-backdrop ${open ? 'show' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-top">
          <div className="brand">
            <span className="brand-mark"><Icon name="check" size={18} /></span>
            <span className="brand-name">{APP_NAME}</span>
          </div>
          <button className="icon-btn sidebar-close" onClick={onClose} aria-label="Close menu">
            <Icon name="close" />
          </button>
        </div>

        <nav className="nav">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              onClick={onClose}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon name={l.icon} />
              <span>{l.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle dark mode" aria-pressed={theme === 'dark'}>
            <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={16} />
            <span className="switch"><span className="knob" /></span>
          </button>
          <div className="profile">
            <span className="avatar">{initials}</span>
            <div>
              <div className="profile-name">{USER_NAME}</div>
              <div className="profile-status"><span className="dot" />Online</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
