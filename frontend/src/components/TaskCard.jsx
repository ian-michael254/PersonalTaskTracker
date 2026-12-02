import { Link } from 'react-router-dom'
import { RiCalendarEventLine, RiCheckLine, RiDeleteBinLine, RiEditLine, RiMore2Fill, RiTimeLine } from '@remixicon/react'
import { getCategoryColor, getCategoryLabel, formatDate, cn } from '../lib/utils'
import { PriorityPill, StatusBadge } from './StatusBadge'
import { useState } from 'react'

export default function TaskCard({ task, onToggle, onEdit, onDelete, compact = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const categoryColor = getCategoryColor(task.category)
  return <article className={cn('group relative rounded-2xl border border-black/[0.06] bg-white p-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-soft', compact ? 'p-3' : '')}>
    <div className="flex items-start gap-3">
      <button aria-label={task.status === 'done' ? 'Mark task as to do' : 'Mark task as complete'} onClick={() => onToggle(task.id)} className={cn('mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-all', task.status === 'done' ? 'border-plum-600 bg-plum-600 text-white' : 'border-ink/15 text-transparent hover:border-plum-500 hover:text-plum-400')}><RiCheckLine size={12} strokeWidth={3} /></button>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3"><Link to={`/tasks/${task.id}`} className={cn('block text-sm font-bold leading-snug tracking-[-0.02em] text-ink transition-colors hover:text-plum-600', task.status === 'done' && 'text-ink/35 line-through')}>{task.title}</Link>
          <div className="relative shrink-0"><button onClick={() => setMenuOpen((open) => !open)} aria-label="Task options" className="rounded-lg p-1 text-ink/25 opacity-0 transition-opacity hover:bg-cloud hover:text-ink group-hover:opacity-100"><RiMore2Fill size={18} /></button>{menuOpen && <><button aria-label="Close task options" className="fixed inset-0 z-10 cursor-default" onClick={() => setMenuOpen(false)} /><div className="absolute right-0 top-8 z-20 w-32 rounded-xl border border-black/[0.07] bg-white p-1.5 shadow-soft"><button onClick={() => { onEdit(task); setMenuOpen(false) }} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold text-ink/65 hover:bg-plum-50 hover:text-plum-700"><RiEditLine size={14} /> Edit</button><button onClick={() => { onDelete(task.id); setMenuOpen(false) }} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold text-coral hover:bg-coral/10"><RiDeleteBinLine size={14} /> Delete</button></div></>}</div>
        </div>
        {!compact && <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink/45">{task.description}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2"><span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-ink/45"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: categoryColor }} />{getCategoryLabel(task.category)}</span><span className="text-ink/15">•</span><span className="inline-flex items-center gap-1 text-[10px] font-semibold text-ink/40"><RiCalendarEventLine size={12} />{formatDate(task.dueDate)}</span><span className="text-ink/15">•</span><PriorityPill priority={task.priority} /></div>
      </div>
    </div>
    {!compact && <div className="mt-4 flex items-center justify-between border-t border-black/[0.05] pt-3"><StatusBadge status={task.status} /><span className="inline-flex items-center gap-1 text-[10px] font-semibold text-ink/35"><RiTimeLine size={12} />{task.estimate}</span></div>}
  </article>
}
