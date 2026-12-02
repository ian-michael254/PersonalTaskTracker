import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { RiAddLine, RiLayoutGridLine, RiListCheck2 } from '@remixicon/react'
import { useTasks } from '../context/TaskContext'
import TaskCard from '../components/TaskCard'
import TaskFilters from '../components/TaskFilters'
import { getCategoryLabel } from '../lib/utils'

export default function TasksPage() {
  const { tasks, toggleTask, deleteTask } = useTasks()
  const { openCreateTask, openEditTask } = useOutletContext()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')
  const [view, setView] = useState('grid')
  const filteredTasks = useMemo(() => tasks.filter((task) => {
    const matchesSearch = `${task.title} ${task.description} ${task.project}`.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'all' || task.category === category
    const matchesStatus = status === 'all' || task.status === status
    return matchesSearch && matchesCategory && matchesStatus
  }), [tasks, search, category, status])

  return <div className="animate-rise space-y-7"><section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">Your whole list, in one place</p><h2 className="mt-1 font-display text-5xl tracking-wide text-ink">All tasks<span className="font-script text-3xl text-plum-500">.</span></h2><p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/45">A clear place for the things you want to carry forward.</p></div><button onClick={openCreateTask} className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-plum-600 px-4 py-3 text-xs font-bold text-white shadow-[0_4px_0_#503451] transition hover:-translate-y-0.5 hover:bg-plum-700 active:translate-y-0 active:shadow-none sm:self-auto"><RiAddLine size={17} /> New task</button></section>
    <TaskFilters search={search} onSearch={setSearch} category={category} onCategory={setCategory} status={status} onStatus={setStatus} />
    <div className="flex items-center justify-between"><p className="text-xs font-semibold text-ink/40"><strong className="text-ink">{filteredTasks.length}</strong> tasks showing {category !== 'all' && <>in <span className="text-plum-600">{getCategoryLabel(category)}</span></>}</p><div className="flex items-center gap-1 rounded-lg bg-white p-1 shadow-sm"><button onClick={() => setView('grid')} className={`rounded-md p-1.5 ${view === 'grid' ? 'bg-plum-100 text-plum-700' : 'text-ink/30'}`} aria-label="Grid view"><RiLayoutGridLine size={16} /></button><button onClick={() => setView('list')} className={`rounded-md p-1.5 ${view === 'list' ? 'bg-plum-100 text-plum-700' : 'text-ink/30'}`} aria-label="List view"><RiListCheck2 size={16} /></button></div></div>
    {filteredTasks.length ? <div className={view === 'grid' ? 'grid gap-4 md:grid-cols-2 xl:grid-cols-3' : 'space-y-3'}>{filteredTasks.map((task) => <TaskCard key={task.id} task={task} compact={view === 'list'} onToggle={toggleTask} onEdit={openEditTask} onDelete={deleteTask} />)}</div> : <div className="panel flex flex-col items-center justify-center px-6 py-20 text-center"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-plum-100 text-plum-600"><RiListCheck2 size={25} /></span><h3 className="mt-5 font-display text-3xl tracking-wide">Nothing matches that.</h3><p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/45">Try another phrase, clear a filter, or make a fresh start with a new task.</p><button onClick={openCreateTask} className="mt-5 rounded-xl bg-plum-600 px-4 py-2.5 text-xs font-bold text-white">Create a task</button></div>}
  </div>
}
