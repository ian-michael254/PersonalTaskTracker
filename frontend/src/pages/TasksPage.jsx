import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { RiDeleteBinLine, RiEditLine, RiSearchLine } from '@remixicon/react'
import PageHeader from '../components/PageHeader'
import { Avatar, PriorityBadge, StatusBadge } from '../components/TaskBits'
import { formatDate, PRIORITY_META, STATUS_META } from '../data/appData'

export default function TasksPage({ tasks, onDelete, onStatusChange }) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')

  const filteredTasks = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim()
    return tasks.filter((task) => {
      const matchesQuery = !normalizedQuery || [task.title, task.description, task.project, task.assignee, ...task.tags].join(' ').toLowerCase().includes(normalizedQuery)
      const matchesStatus = statusFilter === 'all' || task.status === statusFilter
      const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter
      return matchesQuery && matchesStatus && matchesPriority
    })
  }, [priorityFilter, query, statusFilter, tasks])

  function confirmDelete(task) {
    if (window.confirm(`Delete “${task.title}”? This cannot be undone.`)) onDelete(task.id)
  }

  return (
    <div className="content-wrap">
      <PageHeader
        eyebrow="Workspace / Tasks"
        title="All tasks"
        description="Keep the list honest. Add, edit, finish, and clear work as it changes."
        action={{ label: 'New task', to: '/tasks/new' }}
      />

      <section className="panel task-list-panel">
        <div className="task-toolbar">
          <label className="search-field">
            <RiSearchLine size={18} />
            <span className="sr-only">Search tasks</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks, projects, or people" />
          </label>
          <div className="filter-group">
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status">
              <option value="all">All statuses</option>
              {Object.entries(STATUS_META).map(([key, meta]) => <option value={key} key={key}>{meta.label}</option>)}
            </select>
            <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)} aria-label="Filter by priority">
              <option value="all">All priorities</option>
              {Object.entries(PRIORITY_META).map(([key, meta]) => <option value={key} key={key}>{meta.label}</option>)}
            </select>
          </div>
        </div>

        <div className="task-list-summary">
          <span>{filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}</span>
          {(query || statusFilter !== 'all' || priorityFilter !== 'all') && <button onClick={() => { setQuery(''); setStatusFilter('all'); setPriorityFilter('all') }} className="clear-filter">Clear filters</button>}
        </div>

        <div className="recent-table-wrap">
          <table className="task-table task-list-table">
            <thead><tr><th>Task</th><th>Project</th><th>Priority</th><th>Status</th><th>Due</th><th>Owner</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <Link to={`/tasks/${task.id}/edit`} className="table-task-link table-task-link-strong"><span className="table-task-dot" />{task.title}</Link>
                    <p className="table-task-description">{task.description}</p>
                  </td>
                  <td className="muted-cell">{task.project}</td>
                  <td><PriorityBadge priority={task.priority} /></td>
                  <td>
                    <select className="inline-status-select" value={task.status} onChange={(event) => onStatusChange(task.id, event.target.value)} aria-label={`Update status for ${task.title}`}>
                      {Object.entries(STATUS_META).map(([key, meta]) => <option value={key} key={key}>{meta.label}</option>)}
                    </select>
                  </td>
                  <td className="muted-cell whitespace-nowrap">{formatDate(task.dueDate)}</td>
                  <td><Avatar initials={task.initials} /></td>
                  <td>
                    <div className="table-actions">
                      <Link to={`/tasks/${task.id}/edit`} className="icon-button" aria-label={`Edit ${task.title}`}><RiEditLine size={17} /></Link>
                      <button type="button" onClick={() => confirmDelete(task)} className="icon-button icon-button-danger" aria-label={`Delete ${task.title}`}><RiDeleteBinLine size={17} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredTasks.length === 0 && <div className="empty-state"><p className="section-title">No matching tasks</p><p className="empty-copy">Try a different search or clear your filters.</p></div>}
        </div>
      </section>
    </div>
  )
}
