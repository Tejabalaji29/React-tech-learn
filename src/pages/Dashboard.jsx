import { motion } from 'framer-motion'
import { FiCheckCircle, FiClock, FiTarget } from 'react-icons/fi'
import '../styles/Dashboard.css'

const stats = [
  { label: 'Open thoughts', value: '18', icon: FiTarget },
  { label: 'Prioritized', value: '7', icon: FiCheckCircle },
  { label: 'Needs review', value: '3', icon: FiClock },
]

const focusItems = [
  'Draft product architecture notes',
  'Review authentication flow',
  'Shape dashboard data model',
]

function Dashboard() {
  return (
    <section className="dashboard" aria-labelledby="dashboard-title">
      <motion.div
        className="dashboard__header"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <p className="page__eyebrow">Workspace</p>
        <h1 id="dashboard-title">Dashboard</h1>
        <p className="page__lead">
          A lightweight planning surface for what has your attention right now.
        </p>
      </motion.div>

      <div className="dashboard__stats" aria-label="Workspace summary">
        {stats.map(({ icon: Icon, label, value }) => (
          <article className="dashboard-card" key={label}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </div>

      <section className="dashboard-panel" aria-labelledby="focus-title">
        <div>
          <p className="page__eyebrow">Today</p>
          <h2 id="focus-title">Focus queue</h2>
        </div>

        <ul className="focus-list">
          {focusItems.map((item) => (
            <li key={item}>
              <span aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}

export default Dashboard
