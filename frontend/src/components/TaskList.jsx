import { ClipboardCheck, Plus } from 'lucide-react'
import TaskCard from './TaskCard'

function EmptyState({ view, onCreate }) {
  const copy = view === 'completed'
    ? { title: 'No finished tasks yet', body: 'Complete a task and it will show up here as a small win.' }
    : { title: 'Your list is clear', body: 'Add a task to give your next move a little shape.' }

  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-3xl border border-dashed border-plum/20 bg-white/50 px-6 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-plum/10 text-plum"><ClipboardCheck size={25} /></span>
      <h3 className="mt-5 text-base font-extrabold text-navy">{copy.title}</h3>
      <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">{copy.body}</p>
      {view !== 'completed' && <button type="button" onClick={onCreate} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#29447f]"><Plus size={15} />Add a task</button>}
    </div>
  )
}

function TaskList({ tasks, view, onToggle, onEdit, onDelete, onCreate }) {
  if (tasks.length === 0) return <EmptyState view={view} onCreate={onCreate} />

  return (
    <div className="space-y-3">
      {tasks.map((task) => <TaskCard key={task.id} task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />)}
    </div>
  )
}

export default TaskList
