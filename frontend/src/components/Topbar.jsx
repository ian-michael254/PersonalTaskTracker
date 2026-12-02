import { CalendarDays, Plus } from 'lucide-react'

function Topbar({ onCreate }) {
  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())

  return (
    <header className="hidden items-center justify-between gap-4 py-6 lg:flex">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
        <CalendarDays size={15} className="text-plum" />
        {today}
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={onCreate} className="focus-ring flex items-center gap-2 rounded-2xl bg-navy px-4 py-3 text-sm font-bold text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-[#29447f]">
          <Plus size={17} strokeWidth={2.5} />
          Add task
        </button>
      </div>
    </header>
  )
}

export default Topbar
