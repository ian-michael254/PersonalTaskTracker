import { useLocation } from 'react-router-dom'
import { RiBellLine, RiMenu2Line, RiSearch2Line } from '@remixicon/react'
import { currentUser } from '../data/appData'

const titles = { '/': 'Overview', '/tasks': 'All tasks', '/calendar': 'Calendar', '/workspace': 'Workspace' }

export default function Topbar({ onMenu }) {
  const location = useLocation()
  const title = location.pathname.startsWith('/tasks/') ? 'Task detail' : titles[location.pathname] || 'Your desk'

  return <header className="flex items-center justify-between gap-4 border-b border-black/[0.06] bg-cloud/85 px-5 py-4 backdrop-blur lg:px-10">
    <div className="flex items-center gap-3">
      <button onClick={onMenu} aria-label="Open navigation" className="focus-ring rounded-xl p-2 text-ink/50 hover:bg-white lg:hidden"><RiMenu2Line size={21} /></button>
      <div><p className="eyebrow hidden sm:block">Wednesday · December 02, 2026</p><h1 className="mt-0.5 text-lg font-bold tracking-[-0.03em] text-ink lg:text-xl">{title}</h1></div>
    </div>
    <div className="flex items-center gap-2 sm:gap-4">
      <label className="hidden items-center gap-2 rounded-xl border border-black/[0.06] bg-white px-3 py-2 text-xs text-ink/40 shadow-sm md:flex"><RiSearch2Line size={16} /><input className="w-32 bg-transparent outline-none placeholder:text-ink/30" placeholder="Search tasks..." /><kbd className="rounded bg-cloud px-1.5 py-0.5 text-[9px] font-bold text-ink/30">⌘ K</kbd></label>
      <button aria-label="Notifications" className="focus-ring relative rounded-xl border border-black/[0.06] bg-white p-2.5 text-ink/55 shadow-sm hover:text-plum-600"><RiBellLine size={18} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-coral ring-2 ring-white" /></button>
      <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-plum-600 text-[11px] font-bold text-white shadow-sm sm:hidden">{currentUser.initials}</span>
    </div>
  </header>
}
