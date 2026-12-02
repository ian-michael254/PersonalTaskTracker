import { RiCheckboxCircleFill, RiLoader4Line, RiTimeLine } from '@remixicon/react'
import { cn, getPriorityLabel } from '../lib/utils'

export function StatusBadge({ status }) {
  const config = {
    done: { label: 'Done', icon: RiCheckboxCircleFill, className: 'bg-mint/60 text-[#3d6852]' },
    'in-progress': { label: 'In progress', icon: RiLoader4Line, className: 'bg-plum-100 text-plum-700' },
    todo: { label: 'To do', icon: RiTimeLine, className: 'bg-cloud text-ink/50' },
  }[status] || { label: 'To do', icon: RiTimeLine, className: 'bg-cloud text-ink/50' }
  const Icon = config.icon
  return <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold', config.className)}><Icon size={12} />{config.label}</span>
}

export function PriorityPill({ priority }) {
  const styles = { high: 'bg-coral/15 text-[#b65f49]', medium: 'bg-butter/25 text-[#927021]', low: 'bg-mint/45 text-[#47765d]' }
  return <span title={getPriorityLabel(priority)} className={cn('inline-flex items-center gap-1 text-[10px] font-bold capitalize', styles[priority] || styles.low)}><span className="h-1.5 w-1.5 rounded-full bg-current" />{priority}</span>
}
