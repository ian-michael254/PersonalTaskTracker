import { NavLink, useLocation } from 'react-router-dom'
import {
  RiAddLine,
  RiCalendar2Line,
  RiCheckDoubleLine,
  RiDashboardLine,
  RiFolder5Line,
  RiMenuLine,
  RiSettings4Line,
  RiStackLine,
  RiTeamLine,
} from '@remixicon/react'
import { currentUser } from '../data/appData'
import { useTasks } from '../context/TaskContext'
import { cn } from '../lib/utils'

const primaryLinks = [
  { label: 'Overview', to: '/', icon: RiDashboardLine, end: true },
  { label: 'All tasks', to: '/tasks', icon: RiCheckDoubleLine },
  { label: 'Calendar', to: '/calendar', icon: RiCalendar2Line },
]

export default function Sidebar({ onCreateTask, mobileOpen, onClose }) {
  const location = useLocation()
  const { tasks } = useTasks()
  const isWorkspace = location.pathname === '/workspace'
  const completed = tasks.filter((task) => task.status === 'done').length
  const completionPercent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0

  return <>
    {mobileOpen && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-30 bg-ink/30 lg:hidden" />}
    <aside className={cn('fixed inset-y-0 left-0 z-40 flex w-[256px] flex-col border-r border-black/[0.06] bg-white px-5 py-6 transition-transform duration-300 lg:static lg:translate-x-0', mobileOpen ? 'translate-x-0' : '-translate-x-full')}>
      <div className="mb-10 flex items-center justify-between px-2"><NavLink to="/" onClick={onClose} className="group flex items-center gap-3"><span className="relative grid h-10 w-10 place-items-center rounded-[14px] bg-plum-600 text-white shadow-[0_7px_0_#503451] transition-transform group-hover:-translate-y-0.5"><span className="font-display text-[20px] leading-none">P</span><span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-butter" /></span><span><span className="block font-display text-[21px] leading-none tracking-wide text-plum-800">Plumtask</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.2em] text-plum-400">Make room for work</span></span></NavLink><button onClick={onClose} className="rounded-lg p-1 text-plum-500 lg:hidden"><RiMenuLine size={20} /></button></div>
      <button onClick={onCreateTask} className="focus-ring mb-8 flex w-full items-center justify-between rounded-2xl bg-plum-600 px-4 py-3.5 text-sm font-bold text-white shadow-[0_6px_0_#503451] transition-all hover:-translate-y-0.5 hover:bg-plum-700 active:translate-y-0 active:shadow-none"><span className="flex items-center gap-2"><RiAddLine size={19} /> New task</span><span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold">N</span></button>
      <nav className="space-y-1" aria-label="Main navigation"><p className="eyebrow mb-3 px-3">Your desk</p>{primaryLinks.map(({ label, to, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => cn('group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-colors', isActive ? 'bg-plum-100 text-plum-800' : 'text-ink/55 hover:bg-plum-50 hover:text-plum-700')}>{({ isActive }) => <><Icon size={18} className={cn(isActive ? 'text-plum-600' : 'text-ink/35 group-hover:text-plum-600')} /><span>{label}</span>{label === 'All tasks' && <span className="ml-auto rounded-full bg-plum-200 px-2 py-0.5 text-[10px] text-plum-800">{tasks.length}</span>}</>}</NavLink>)}</nav>
      <div className="mt-9 space-y-1"><p className="eyebrow mb-3 px-3">The studio</p><NavLink to="/workspace" onClick={onClose} className={cn('group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-colors', isWorkspace ? 'bg-plum-100 text-plum-800' : 'text-ink/55 hover:bg-plum-50 hover:text-plum-700')}><RiFolder5Line size={18} className={isWorkspace ? 'text-plum-600' : 'text-ink/35 group-hover:text-plum-600'} /> Workspace</NavLink><button className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold text-ink/55 transition-colors hover:bg-plum-50 hover:text-plum-700"><RiTeamLine size={18} className="text-ink/35 group-hover:text-plum-600" /> People <span className="ml-auto text-[10px] font-bold text-ink/25">3</span></button><button className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold text-ink/55 transition-colors hover:bg-plum-50 hover:text-plum-700"><RiSettings4Line size={18} className="text-ink/35 group-hover:text-plum-600" /> Settings</button></div>
      <div className="mt-auto rounded-2xl bg-plum-50 p-4"><div className="mb-3 flex items-center justify-between"><RiStackLine size={18} className="text-plum-600" /><span className="text-[10px] font-bold uppercase tracking-widest text-plum-400">Your board</span></div><div className="mb-2 flex items-end justify-between"><span className="font-display text-3xl leading-none text-plum-800">{completionPercent}%</span><span className="text-[10px] font-semibold text-plum-600">{completed} / {tasks.length} done</span></div><div className="h-1.5 overflow-hidden rounded-full bg-plum-200"><div className="h-full rounded-full bg-plum-600 transition-all" style={{ width: `${completionPercent}%` }} /></div><p className="mt-3 text-[11px] leading-relaxed text-plum-700/65">A tidy list is a kind thing to future-you.</p></div>
      <div className="mt-5 flex items-center gap-3 border-t border-black/[0.06] px-2 pt-5"><span className="grid h-9 w-9 place-items-center rounded-full bg-plum-600 text-xs font-bold text-white">{currentUser.initials}</span><div className="min-w-0"><p className="truncate text-xs font-bold text-ink">{currentUser.name}</p><p className="truncate text-[10px] text-ink/40">{currentUser.role}</p></div><span className="ml-auto h-2 w-2 rounded-full bg-mint" /></div>
    </aside>
  </>
}
