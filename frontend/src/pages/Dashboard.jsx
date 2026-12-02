import { useMemo, useState } from 'react'
import { ArrowUpRight, CheckCircle2, CircleDashed, Filter, ListTodo, Search, Sparkles } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'
import StatCard from '../components/StatCard'
import TaskList from '../components/TaskList'

const viewCopy = {
  all: { eyebrow: 'Your command center', title: 'Make space for what matters.', subtitle: 'A calm place to collect the details, then keep moving.' },
  active: { eyebrow: 'In motion', title: 'Keep the momentum.', subtitle: 'A short list of the things that still need your attention.' },
  completed: { eyebrow: 'A little archive of wins', title: 'Look how far you have come.', subtitle: 'Finished tasks are proof that your plans are becoming real.' }
}

function Dashboard({ view }) {
  const { tasks, toggleTask, deleteTask, onEdit, onCreate } = useOutletContext()
  const [query, setQuery] = useState('')
  const [priority, setPriority] = useState('All')

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length
    const active = tasks.length - completed
    const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0
    return { completed, active, progress }
  }, [tasks])

  const visibleTasks = useMemo(() => {
    const search = query.trim().toLowerCase()
    return tasks
      .filter((task) => view === 'all' || (view === 'active' ? !task.completed : task.completed))
      .filter((task) => priority === 'All' || task.priority === priority)
      .filter((task) => !search || `${task.title} ${task.details} ${task.category}`.toLowerCase().includes(search))
      .sort((a, b) => Number(a.completed) - Number(b.completed) || (a.dueDate || '9999').localeCompare(b.dueDate || '9999'))
  }, [priority, query, tasks, view])

  const copy = viewCopy[view]

  return (
    <div className="pt-5 lg:pt-3">
      <section className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-navy via-[#303e7b] to-plum px-6 py-7 text-white shadow-lift sm:px-9 sm:py-9">
        <div className="absolute -right-14 -top-20 h-64 w-64 rounded-full border-[30px] border-white/5" />
        <div className="absolute -bottom-28 right-32 h-52 w-52 rounded-full bg-rose/20 blur-3xl" />
        <div className="relative max-w-2xl">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/55"><Sparkles size={14} className="text-[#f6a2bd]" /> {copy.eyebrow}</div>
          <h1 className="mt-4 max-w-xl text-3xl font-black leading-[1.05] tracking-[-0.06em] sm:text-5xl">{copy.title}</h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/65">{copy.subtitle}</p>
          <div className="mt-7 flex flex-wrap items-center gap-4 text-xs font-semibold text-white/70">
            <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#f6a2bd]" />{stats.active} active task{stats.active === 1 ? '' : 's'}</span>
            <span className="h-4 w-px bg-white/20" />
            <span>{stats.progress}% complete this list</span>
          </div>
        </div>
      </section>

      <section className="mt-5 grid gap-4 sm:grid-cols-3">
        <StatCard label="Open tasks" value={stats.active} hint={stats.active ? 'Keep the next step visible' : 'Nothing pressing right now'} icon={ListTodo} accent="bg-rose/10 text-rose" />
        <StatCard label="Completed" value={stats.completed} hint="Every check counts" icon={CheckCircle2} accent="bg-plum/10 text-plum" />
        <StatCard label="Overall progress" value={`${stats.progress}%`} hint="Your current rhythm" progress={stats.progress} icon={CircleDashed} accent="bg-navy/10 text-navy" />
      </section>

      <section className="mt-9">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">{view === 'all' ? 'Everything in one place' : view === 'active' ? 'What is next' : 'Done and dusted'}</p>
            <div className="mt-1 flex items-center gap-2"><h2 className="text-xl font-black tracking-[-0.04em] text-navy">{view === 'all' ? 'Your tasks' : view === 'active' ? 'Active tasks' : 'Completed tasks'}</h2><span className="rounded-full bg-plum/10 px-2 py-1 text-[10px] font-black text-plum">{visibleTasks.length}</span></div>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="focus-within:ring-4 focus-within:ring-rose/10 flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2.5 sm:w-52">
              <Search size={15} className="shrink-0 text-slate-400" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks" className="w-full bg-transparent text-xs font-semibold text-navy outline-none placeholder:text-slate-400" />
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2.5">
              <Filter size={14} className="text-plum" />
              <select value={priority} onChange={(event) => setPriority(event.target.value)} className="bg-transparent text-xs font-bold text-navy outline-none"><option>All</option><option>High</option><option>Medium</option><option>Low</option></select>
            </label>
          </div>
        </div>
        <div className="mt-5">
          <TaskList tasks={visibleTasks} view={view} onToggle={toggleTask} onEdit={onEdit} onDelete={deleteTask} onCreate={onCreate} />
        </div>
      </section>

      <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-slate-400"><ArrowUpRight size={14} className="text-rose" /> Tip: break a big task into the smallest visible next step.</div>
    </div>
  )
}

export default Dashboard
