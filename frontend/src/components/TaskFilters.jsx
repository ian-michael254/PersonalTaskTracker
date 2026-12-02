import { RiEqualizer2Line, RiSearch2Line } from '@remixicon/react'
import { categories } from '../data/appData'
import { cn } from '../lib/utils'

export default function TaskFilters({ search, onSearch, category, onCategory, status, onStatus }) {
  return <div className="flex flex-col gap-3 rounded-2xl border border-black/[0.06] bg-white p-3 shadow-card lg:flex-row lg:items-center">
    <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-cloud px-3 py-2.5 text-ink/40"><RiSearch2Line size={17} /><input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search by task or project" className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-ink/30" /></label>
    <div className="flex items-center gap-2 overflow-x-auto quiet-scrollbar"><span className="hidden items-center gap-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-ink/30 xl:flex"><RiEqualizer2Line size={14} /> Filter</span>{categories.map((item) => <button key={item.id} onClick={() => onCategory(item.id)} className={cn('whitespace-nowrap rounded-lg px-2.5 py-2 text-[10px] font-bold transition-colors', category === item.id ? 'bg-plum-600 text-white' : 'text-ink/45 hover:bg-plum-50 hover:text-plum-700')}>{item.label}</button>)}<span className="h-5 w-px bg-black/[0.07]" />{['all', 'todo', 'in-progress', 'done'].map((item) => <button key={item} onClick={() => onStatus(item)} className={cn('whitespace-nowrap rounded-lg px-2.5 py-2 text-[10px] font-bold capitalize transition-colors', status === item ? 'bg-plum-100 text-plum-700' : 'text-ink/35 hover:bg-cloud')}>{item === 'all' ? 'Any status' : item.replace('-', ' ')}</button>)}</div>
  </div>
}
