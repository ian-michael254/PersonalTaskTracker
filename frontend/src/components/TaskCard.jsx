import { CalendarDays, Check, Circle, Pencil, Tag, Trash2 } from 'lucide-react'

const priorityStyles = {
  High: 'bg-rose/10 text-rose',
  Medium: 'bg-plum/10 text-plum',
  Low: 'bg-navy/8 text-navy'
}

function formatDueDate(date) {
  if (!date) return 'No due date'
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date(`${date}T12:00:00`))
}

function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const isOverdue = !task.completed && task.dueDate && new Date(`${task.dueDate}T23:59:59`) < new Date()

  return (
    <article className={`group rounded-2xl border bg-white/90 p-4 transition hover:-translate-y-0.5 hover:shadow-soft ${task.completed ? 'border-slate-200/70 opacity-75' : 'border-white shadow-sm'}`}>
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          className={`focus-ring mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition ${task.completed ? 'border-plum bg-plum text-white' : 'border-slate-300 text-transparent hover:border-rose hover:text-rose/30'}`}
          aria-label={task.completed ? `Mark ${task.title} as active` : `Mark ${task.title} as complete`}
        >
          {task.completed ? <Check size={14} strokeWidth={3} /> : <Circle size={10} fill="currentColor" strokeWidth={0} />}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className={`truncate pr-2 text-sm font-extrabold tracking-[-0.01em] ${task.completed ? 'text-slate-400 line-through' : 'text-navy'}`}>{task.title}</h3>
              <p className={`mt-1 line-clamp-2 text-xs leading-5 ${task.completed ? 'text-slate-400' : 'text-slate-500'}`}>{task.details || 'No additional details.'}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
              <button type="button" onClick={() => onEdit(task)} className="focus-ring rounded-lg p-1.5 text-slate-400 hover:bg-plum/10 hover:text-plum" aria-label={`Edit ${task.title}`}><Pencil size={15} /></button>
              <button type="button" onClick={() => onDelete(task.id)} className="focus-ring rounded-lg p-1.5 text-slate-400 hover:bg-rose/10 hover:text-rose" aria-label={`Delete ${task.title}`}><Trash2 size={15} /></button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-semibold text-slate-400">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 ${priorityStyles[task.priority] || priorityStyles.Medium}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{task.priority || 'Medium'} priority</span>
            <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} className={isOverdue ? 'text-rose' : ''} /><span className={isOverdue ? 'text-rose' : ''}>{isOverdue ? 'Overdue' : formatDueDate(task.dueDate)}</span></span>
            {task.category && <span className="inline-flex items-center gap-1.5"><Tag size={13} />{task.category}</span>}
          </div>
        </div>
      </div>
    </article>
  )
}

export default TaskCard
