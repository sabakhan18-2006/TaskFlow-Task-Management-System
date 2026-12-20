import Icon from './Icon.jsx'

// One statistic card on the dashboard.
export default function StatCard({ icon, value, label, tone }) {
  return (
    <div className={`stat-card tone-${tone}`}>
      <span className="stat-icon"><Icon name={icon} size={20} /></span>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}
