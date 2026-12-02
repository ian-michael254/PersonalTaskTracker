import { useEffect, useState } from 'react'
import { CalendarDays, Check, Tag, X } from 'lucide-react'

const blankTask = { title: '', details: '', category: 'Personal', priority: 'Medium', dueDate: '' }

function TaskFormModal({ open, task, onClose, onSubmit }) {
  const [form, setForm] = useState(blankTask)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    setForm(task ? { title: task.title, details: task.details, category: task.category, priority: task.priority, dueDate: task.dueDate } : blankTask)
    setError('')
  }, [open, task])

  if (!open) return null

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim()) {
      setError('Give this task a title first.')
      return
    }
    onSubmit({ ...form, title: form.title.trim(), details: form.details.trim() })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy/35 p-0 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="task-form-title">
      <div className="w-full max-w-xl overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:rounded-[28px]">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5 sm:px-7">
          <div>
            <p className="eyebrow">{task ? 'Refine the plan' : 'Make room for progress'}</p>
            <h2 id="task-form-title" className="mt-1 text-xl font-black tracking-[-0.04em] text-navy">{task ? 'Edit task' : 'New task'}</h2>
          </div>
          <button type="button" onClick={onClose} className="focus-ring rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-navy" aria-label="Close task form"><X size={19} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6 sm:px-7">
          <div>
            <label htmlFor="task-title" className="mb-2 block text-xs font-bold text-navy">Task title <span className="text-rose">*</span></label>
            <input id="task-title" autoFocus value={form.title} onChange={(event) => updateField('title', event.target.value)} placeholder="What needs your attention?" className="focus-ring w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-semibold text-navy placeholder:text-slate-300" />
          </div>
          <div>
            <label htmlFor="task-details" className="mb-2 block text-xs font-bold text-navy">Details</label>
            <textarea id="task-details" rows="3" value={form.details} onChange={(event) => updateField('details', event.target.value)} placeholder="Add a little context so future-you knows where to start." className="focus-ring w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-medium text-navy placeholder:text-slate-300" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="task-priority" className="mb-2 block text-xs font-bold text-navy">Priority</label>
              <select id="task-priority" value={form.priority} onChange={(event) => updateField('priority', event.target.value)} className="focus-ring w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50/70 px-3 py-3 text-sm font-semibold text-navy">
                <option>High</option><option>Medium</option><option>Low</option>
              </select>
            </div>
            <div>
              <label htmlFor="task-category" className="mb-2 block text-xs font-bold text-navy">Category</label>
              <div className="relative"><Tag size={14} className="pointer-events-none absolute left-3 top-3.5 text-plum" /><input id="task-category" value={form.category} onChange={(event) => updateField('category', event.target.value)} className="focus-ring w-full rounded-2xl border border-slate-200 bg-slate-50/70 py-3 pl-9 pr-3 text-sm font-semibold text-navy" /></div>
            </div>
            <div>
              <label htmlFor="task-due-date" className="mb-2 block text-xs font-bold text-navy">Due date</label>
              <div className="relative"><CalendarDays size={14} className="pointer-events-none absolute left-3 top-3.5 text-plum" /><input id="task-due-date" type="date" value={form.dueDate} onChange={(event) => updateField('dueDate', event.target.value)} className="focus-ring w-full rounded-2xl border border-slate-200 bg-slate-50/70 py-3 pl-9 pr-2 text-sm font-semibold text-navy" /></div>
            </div>
          </div>
          {error && <p className="rounded-xl bg-rose/10 px-3 py-2 text-xs font-bold text-rose">{error}</p>}
          <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} className="focus-ring rounded-2xl px-5 py-3 text-sm font-bold text-slate-500 transition hover:bg-slate-100">Cancel</button>
            <button type="submit" className="focus-ring inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose to-plum px-5 py-3 text-sm font-bold text-white shadow-lift transition hover:-translate-y-0.5"><Check size={17} strokeWidth={2.5} />{task ? 'Save changes' : 'Create task'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskFormModal
