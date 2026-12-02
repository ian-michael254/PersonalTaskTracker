import { useState } from 'react'
import { RiCloseLine, RiSave3Line } from '@remixicon/react'
import { categories } from '../data/appData'

const blankTask = { title: '', description: '', category: 'design', priority: 'medium', dueDate: '2026-12-08', estimate: '45 min', project: 'Northstar app' }

export default function TaskForm({ task, onSubmit, onCancel }) {
  const [form, setForm] = useState(task ? { ...task } : blankTask)
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }))
  const handleSubmit = (event) => { event.preventDefault(); if (!form.title.trim()) return; onSubmit({ ...form, title: form.title.trim(), description: form.description.trim() }) }
  return <form onSubmit={handleSubmit} className="space-y-5">
    <div><label className="eyebrow mb-2 block">Task name</label><input autoFocus required value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="Give this task a clear name" className="focus-ring w-full rounded-xl border border-black/[0.08] bg-cloud px-3.5 py-3 text-sm font-semibold outline-none transition placeholder:font-normal placeholder:text-ink/30" /></div>
    <div><label className="eyebrow mb-2 block">A little context <span className="font-normal normal-case tracking-normal text-ink/25">(optional)</span></label><textarea rows="3" value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="What does done look like?" className="focus-ring w-full resize-none rounded-xl border border-black/[0.08] bg-cloud px-3.5 py-3 text-sm leading-relaxed outline-none transition placeholder:text-ink/30" /></div>
    <div className="grid gap-4 sm:grid-cols-2">
      <div><label className="eyebrow mb-2 block">Area</label><select value={form.category} onChange={(event) => update('category', event.target.value)} className="focus-ring w-full appearance-none rounded-xl border border-black/[0.08] bg-cloud px-3.5 py-3 text-sm font-semibold outline-none">{categories.filter((category) => category.id !== 'all').map((category) => <option key={category.id} value={category.id}>{category.label}</option>)}</select></div>
      <div><label className="eyebrow mb-2 block">Priority</label><select value={form.priority} onChange={(event) => update('priority', event.target.value)} className="focus-ring w-full appearance-none rounded-xl border border-black/[0.08] bg-cloud px-3.5 py-3 text-sm font-semibold outline-none"><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></div>
      <div><label className="eyebrow mb-2 block">Due date</label><input type="date" value={form.dueDate} onChange={(event) => update('dueDate', event.target.value)} className="focus-ring w-full rounded-xl border border-black/[0.08] bg-cloud px-3.5 py-3 text-sm font-semibold outline-none" /></div>
      <div><label className="eyebrow mb-2 block">Time estimate</label><select value={form.estimate} onChange={(event) => update('estimate', event.target.value)} className="focus-ring w-full appearance-none rounded-xl border border-black/[0.08] bg-cloud px-3.5 py-3 text-sm font-semibold outline-none"><option>15 min</option><option>30 min</option><option>45 min</option><option>1 hr</option><option>1.5 hr</option><option>2 hr</option></select></div>
    </div>
    <div className="flex items-center justify-end gap-3 border-t border-black/[0.06] pt-5"><button type="button" onClick={onCancel} className="inline-flex items-center gap-1 rounded-xl px-3.5 py-2.5 text-xs font-bold text-ink/50 hover:bg-cloud"><RiCloseLine size={16} /> Cancel</button><button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-plum-600 px-4 py-2.5 text-xs font-bold text-white shadow-[0_4px_0_#503451] transition hover:bg-plum-700 active:translate-y-0.5 active:shadow-none"><RiSave3Line size={15} />{task ? 'Save changes' : 'Create task'}</button></div>
  </form>
}
