import { RiArrowUpLine, RiCheckLine, RiFocus3Line, RiTimeLine } from '@remixicon/react'
import { cn } from '../lib/utils'

const iconMap = { done: RiCheckLine, focus: RiFocus3Line, open: RiTimeLine }

export default function MetricCard({ label, value, note, tone = 'plum', trend, type }) {
  const Icon = iconMap[type] || RiFocus3Line
  const tones = { plum: 'bg-plum-600 text-white', butter: 'bg-butter text-ink', mint: 'bg-mint text-ink', cloud: 'bg-white text-ink' }
  return <div className={cn('panel relative overflow-hidden p-5', tone === 'plum' ? 'border-plum-600/20' : '')}>
    <div className="flex items-start justify-between"><span className={cn('grid h-9 w-9 place-items-center rounded-xl', tones[tone])}><Icon size={18} /></span>{trend && <span className="flex items-center gap-1 text-[10px] font-bold text-[#47765d]"><RiArrowUpLine size={13} />{trend}</span>}</div>
    <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">{label}</p>
    <p className="mt-1 font-display text-4xl leading-none tracking-wide text-ink">{value}</p>
    <p className="mt-2 max-w-[190px] text-xs leading-relaxed text-ink/45">{note}</p>
    {tone === 'plum' && <span className="absolute -bottom-9 -right-4 h-24 w-24 rounded-full border-[14px] border-white/10" />}
  </div>
}
