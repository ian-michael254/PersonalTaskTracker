export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function formatDate(dateString, options = {}) {
  if (!dateString) return 'No date'
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', ...options }).format(new Date(`${dateString}T12:00:00`))
}

export function formatLongDate(dateString) {
  if (!dateString) return 'No date'
  return new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date(`${dateString}T12:00:00`))
}

export function getCategoryColor(category) {
  return { design: '#ed9b82', product: '#b9d9ca', writing: '#f2c978' }[category] || '#774D78'
}

export function getCategoryLabel(category) {
  return { design: 'Design', product: 'Product', writing: 'Writing' }[category] || 'General'
}

export function getPriorityLabel(priority) {
  return { high: 'High priority', medium: 'Medium priority', low: 'Low priority' }[priority] || 'No priority'
}
