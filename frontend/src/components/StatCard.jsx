function StatCard({ label, value, hint, icon: Icon, accent, progress }) {
  return (
    <div className="glass-panel rounded-3xl p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-black tracking-[-0.06em] text-navy">{value}</p>
        </div>
        <span className={`grid h-10 w-10 place-items-center rounded-2xl ${accent}`}>
          <Icon size={18} />
        </span>
      </div>
      {progress !== undefined ? (
        <div className="mt-4">
          <div className="mb-2 flex justify-between text-[10px] font-bold text-slate-400"><span>{hint}</span><span>{progress}%</span></div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-rose to-plum transition-all" style={{ width: `${progress}%` }} /></div>
        </div>
      ) : <p className="mt-3 text-[11px] font-medium text-slate-400">{hint}</p>}
    </div>
  )
}

export default StatCard
