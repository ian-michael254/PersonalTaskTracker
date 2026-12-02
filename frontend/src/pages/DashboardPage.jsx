import { Link } from 'react-router-dom'
import { RiArrowRightLine, RiCheckboxCircleLine, RiFlashlightLine, RiListCheck3, RiStackLine } from '@remixicon/react'
import PageHeader from '../components/PageHeader'
import { Avatar, CompletionMark, PriorityBadge, StatCard, StatusBadge } from '../components/TaskBits'
import { formatDate } from '../data/appData'

export default function DashboardPage({ tasks }) {
  const openTasks = tasks.filter((task) => task.status !== 'done')
  const completed = tasks.filter((task) => task.status === 'done')
  const dueSoon = openTasks.filter((task) => {
    const daysUntilDue = (new Date(`${task.dueDate}T12:00:00`) - new Date()) / 86400000
    return daysUntilDue >= 0 && daysUntilDue <= 7
  }).length
  const focusTasks = [...openTasks].sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 3)
  const recentTasks = [...tasks].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4)

  return (
    <div className="content-wrap">
      <PageHeader
        eyebrow="Wednesday, December 2, 2026"
        title="Keep the work moving."
        description="A quick read on what needs your attention today."
        action={{ label: 'New task', to: '/tasks/new' }}
      />

      <section className="stats-grid" aria-label="Task overview">
        <StatCard label="Open tasks" value={openTasks.length} note="Across your workspace" icon={RiListCheck3} accent="green" />
        <StatCard label="Due soon" value={dueSoon} note="In the next 7 days" icon={RiFlashlightLine} accent="amber" />
        <StatCard label="Completed" value={completed.length} note="Nice work this week" icon={RiCheckboxCircleLine} accent="dark" />
        <StatCard label="Projects" value={new Set(tasks.map((task) => task.project)).size} note="With active work" icon={RiStackLine} accent="fern" />
      </section>

      <section className="dashboard-grid">
        <div className="panel focus-panel">
          <div className="panel-heading">
            <div>
              <p className="section-kicker">Focus list</p>
              <h2 className="section-title">What needs attention</h2>
            </div>
            <Link to="/tasks" className="text-link">View all <RiArrowRightLine size={16} /></Link>
          </div>
          <div className="focus-list">
            {focusTasks.map((task) => (
              <Link to={`/tasks/${task.id}/edit`} className="focus-item" key={task.id}>
                <CompletionMark done={task.status === 'done'} />
                <div className="min-w-0 flex-1">
                  <p className="task-title truncate">{task.title}</p>
                  <p className="task-meta">{task.project} <span className="meta-separator">·</span> Due {formatDate(task.dueDate)}</p>
                </div>
                <PriorityBadge priority={task.priority} />
              </Link>
            ))}
            {focusTasks.length === 0 && <p className="empty-copy">You’re all caught up.</p>}
          </div>
        </div>

        <div className="panel progress-panel">
          <div className="panel-heading">
            <div>
              <p className="section-kicker">This week</p>
              <h2 className="section-title">Progress at a glance</h2>
            </div>
          </div>
          <div className="progress-ring-wrap">
            <div className="progress-ring" style={{ '--progress': `${Math.round((completed.length / Math.max(tasks.length, 1)) * 100)}%` }}>
              <div className="progress-ring-inner">
                <span className="progress-number">{Math.round((completed.length / Math.max(tasks.length, 1)) * 100)}%</span>
                <span className="progress-caption">complete</span>
              </div>
            </div>
            <div className="progress-copy">
              <p className="font-semibold text-ink">Good momentum.</p>
              <p className="text-sm leading-6 text-ink/55">Finish the open work before adding more to the list.</p>
            </div>
          </div>
          <div className="progress-legend">
            <span><span className="legend-dot bg-canopy" /> {completed.length} complete</span>
            <span><span className="legend-dot bg-fern" /> {openTasks.length} remaining</span>
          </div>
        </div>
      </section>

      <section className="panel recent-panel">
        <div className="panel-heading">
          <div>
            <p className="section-kicker">Recently added</p>
            <h2 className="section-title">Your latest tasks</h2>
          </div>
          <Link to="/tasks/new" className="quiet-action">Add another</Link>
        </div>
        <div className="recent-table-wrap">
          <table className="task-table">
            <thead><tr><th>Task</th><th>Project</th><th>Status</th><th>Due</th><th>Owner</th></tr></thead>
            <tbody>
              {recentTasks.map((task) => (
                <tr key={task.id}>
                  <td><Link to={`/tasks/${task.id}/edit`} className="table-task-link"><span className="table-task-dot" />{task.title}</Link></td>
                  <td className="muted-cell">{task.project}</td>
                  <td><StatusBadge status={task.status} /></td>
                  <td className="muted-cell">{formatDate(task.dueDate)}</td>
                  <td><Avatar initials={task.initials} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
