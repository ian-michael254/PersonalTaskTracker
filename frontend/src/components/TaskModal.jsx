import { RiCloseLine, RiSparkling2Line } from '@remixicon/react'
import TaskForm from './TaskForm'

export default function TaskModal({ open, task, onSubmit, onClose }) {
  if (!open) return null
  return <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={task ? 'Edit task' : 'Create task'}>
    <div className="animate-rise max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[26px] border border-white/50 bg-white p-5 shadow-soft sm:p-7">
      <div className="mb-7 flex items-start justify-between"><div><div className="mb-2 flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-plum-100 text-plum-600"><RiSparkling2Line size={15} /></span><span className="eyebrow">{task ? 'Shape the task' : 'Make room for it'}</span></div><h2 className="font-display text-3xl tracking-wide text-ink">{task ? 'A useful edit' : 'What needs doing?'}</h2><p className="mt-1 text-xs text-ink/45">Small, clear, and ready to move forward.</p></div><button onClick={onClose} aria-label="Close modal" className="rounded-xl p-2 text-ink/35 hover:bg-cloud hover:text-ink"><RiCloseLine size={20} /></button></div>
      <TaskForm task={task} onSubmit={onSubmit} onCancel={onClose} />
    </div>
  </div>
}
