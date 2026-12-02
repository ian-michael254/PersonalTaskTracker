import { RiCheckboxCircleLine, RiTimeLine } from '@remixicon/react'
import { PRIORITY_META, STATUS_META } from '../data/appData'

export function StatusBadge({ status }) {
  const meta = STATUS_META[status] || STATUS_META.backlog
  return (
    <span className={`status-badge status-${meta.tone}`}>
      <span className="status-dot" style={{ backgroundColor: meta.dot }} />
      {meta.label}
    </span>
  )
}

export function PriorityBadge({ priority }) {
  const meta = PRIORITY_META[priority] || PRIORITY_META.medium
  return <span className={`priority-badge priority-${meta.tone}`}>{meta.label}</span>
}

export function Avatar({ initials, tone = 'light' }) {
  return <span className={`avatar avatar-${tone}`}>{initials || '—'}</span>
}

export function StatCard({ label, value, note, icon: Icon, accent = 'green' }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className={`stat-icon stat-icon-${accent}`}><Icon size={18} /></span>
        <span className="stat-label">{label}</span>
      </div>
      <p className="stat-value">{value}</p>
      <p className="stat-note">{note}</p>
    </article>
  )
}

export function TaskCount({ count, label }) {
  return (
    <span className="task-count">
      {count} {label}
    </span>
  )
}

export function CompletionMark({ done }) {
  return done ? <RiCheckboxCircleLine size={20} className="text-canopy" /> : <RiTimeLine size={19} className="text-ink/25" />
}
