const statusStyles = {
  'Open':        'bg-blue-100   text-blue-700   border-blue-200',
  'In Progress': 'bg-amber-100  text-amber-700  border-amber-200',
  'Closed':      'bg-green-100  text-green-700  border-green-200',
  'Blocked':     'bg-red-100    text-red-700    border-red-200',
}

const priorityStyles = {
  'Critical': 'bg-red-100    text-red-700    border-red-200',
  'High':     'bg-orange-100 text-orange-700 border-orange-200',
  'Medium':   'bg-yellow-100 text-yellow-700 border-yellow-200',
  'Low':      'bg-slate-100  text-slate-600  border-slate-200',
}

const priorityDots = {
  Critical: 'bg-red-500',
  High:     'bg-orange-500',
  Medium:   'bg-yellow-500',
  Low:      'bg-slate-400',
}

export default function Badge({ type = 'status', value, size = 'md' }) {
  const styles  = type === 'status' ? statusStyles  : priorityStyles
  const classes = styles[value] || 'bg-slate-100 text-slate-600 border-slate-200'
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1'

  return (
    <span className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${classes} ${sizeClass}`}>
      {type === 'priority' && (
        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${priorityDots[value] || 'bg-slate-400'}`} />
      )}
      {value}
    </span>
  )
}
