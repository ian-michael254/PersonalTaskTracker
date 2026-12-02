import { CheckCheck, CircleCheckBig, Clock3, LayoutDashboard, Plus, Sparkles, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'All tasks', icon: LayoutDashboard, end: true },
  { to: '/active', label: 'Active', icon: Clock3 },
  { to: '/completed', label: 'Completed', icon: CircleCheckBig }
]

function Sidebar({ onCreate, mobileOpen, onClose }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-[268px] flex-col border-r border-white/70 bg-navy px-5 py-6 text-white shadow-2xl transition-transform duration-300 lg:relative lg:translate-x-0 lg:shadow-none ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
    >
      <div className="mb-12 flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-rose via-plum to-violet shadow-lift">
            <CheckCheck size={21} strokeWidth={2.5} />
          </span>
          <div>
            <div className="text-[17px] font-black tracking-[-0.04em]">taskflow</div>
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">personal OS</div>
          </div>
        </div>
        <button type="button" onClick={onClose} className="rounded-lg p-1 text-white/60 hover:bg-white/10 lg:hidden" aria-label="Close navigation">
          <X size={18} />
        </button>
      </div>

      <div className="px-2">
        <button
          type="button"
          onClick={onCreate}
          className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-rose px-4 py-3.5 text-sm font-bold shadow-lift transition hover:-translate-y-0.5 hover:bg-[#d34a7f]"
        >
          <Plus size={18} strokeWidth={2.5} />
          New task
          <span className="ml-auto rounded-md bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold text-white/70">N</span>
        </button>
      </div>

      <div className="mt-10">
        <p className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">Workspace</p>
        <nav className="mt-3 space-y-1" aria-label="Task views">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
          className={({ isActive }) => `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive ? 'bg-white/[0.12] text-white shadow-inner' : 'text-white/55 hover:bg-white/[0.08] hover:text-white'}`}
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} className={isActive ? 'text-rose' : 'text-white/45 group-hover:text-white/80'} />
                  {label}
                  {label === 'All tasks' && <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/55">view</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.06] p-4">
        <div className="mb-3 flex items-center gap-2 text-xs font-bold text-white/80"><Sparkles size={15} className="text-rose" /> Small steps, big shift.</div>
        <p className="text-xs leading-5 text-white/45">Keep the list light. Progress comes from knowing what matters next.</p>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-white/10 px-2 pt-5">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#f4bbca] to-[#d77da2] text-xs font-black text-navy">IM</div>
        <div className="min-w-0">
          <div className="truncate text-xs font-bold">Ian Michael</div>
          <div className="truncate text-[11px] text-white/40">Personal workspace</div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
