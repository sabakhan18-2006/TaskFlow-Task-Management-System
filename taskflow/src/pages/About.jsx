import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

const features = [
  { icon: 'plus', title: 'Add tasks quickly', text: 'Create tasks with a title, description, priority and status in seconds.' },
  { icon: 'edit', title: 'Edit and update', text: 'Change any detail later, or switch a task between Pending and Completed from the list.' },
  { icon: 'trash', title: 'Safe deleting', text: 'Every delete asks for confirmation, so nothing disappears by accident.' },
  { icon: 'filter', title: 'Search and filter', text: 'Find tasks by keyword, status or priority.' },
  { icon: 'target', title: 'Live dashboard', text: 'Totals for completed, pending and deleted tasks update as you work.' },
  { icon: 'save', title: 'Saved in your browser', text: 'Your tasks stay after a refresh. No account or server required.' },
]

export default function About() {
  return (
    <div className="page">
      <div className="page-head">
        <h1>About TaskFlow</h1>
        <p>A simple way to plan your day and see your progress.</p>
      </div>

      <section className="card about-intro">
        <p>
          TaskFlow helps you organise daily work in one place. Add the things you need to do, mark
          how important they are, and tick them off as you finish. The dashboard shows how much is
          done and how much is still waiting, so you always know where you stand.
        </p>
        <p>
          It was built with React, React Router and plain CSS as a university web technology project.
          All data is stored locally in your browser using localStorage.
        </p>
      </section>

      <h2 className="section-title">Main features</h2>
      <section className="feature-grid">
        {features.map((f) => (
          <article key={f.title} className="card feature">
            <span className="feature-icon"><Icon name={f.icon} size={20} /></span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </section>

      <div className="cta">
        <span>Ready to get organised?</span>
        <Link className="btn btn-primary" to="/add">Add a task</Link>
      </div>
    </div>
  )
}
