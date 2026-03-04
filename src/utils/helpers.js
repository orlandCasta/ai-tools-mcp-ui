export function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-US', {
    year:  'numeric',
    month: 'short',
    day:   'numeric',
  })
}

export function formatDistanceToNow(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  const now  = new Date()
  const diff = Math.floor((now - date) / 1000)

  if (diff < 60)                return 'just now'
  if (diff < 3600)              return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400)             return `${Math.floor(diff / 3600)}h ago`
  if (diff < 86400 * 30)        return `${Math.floor(diff / 86400)}d ago`
  if (diff < 86400 * 365)       return `${Math.floor(diff / (86400 * 30))}mo ago`
  return `${Math.floor(diff / (86400 * 365))}y ago`
}

export function generateId(prefix = 'TKT') {
  const num = Math.floor(Math.random() * 900) + 100
  return `${prefix}-${num}`
}

export function getStatsFromTickets(tickets) {
  return {
    total:      tickets.length,
    open:       tickets.filter(t => t.status === 'Open').length,
    inProgress: tickets.filter(t => t.status === 'In Progress').length,
    closed:     tickets.filter(t => t.status === 'Closed').length,
    blocked:    tickets.filter(t => t.status === 'Blocked').length,
  }
}

export function applyFilters(tickets, filters) {
  return tickets.filter(ticket => {
    const matchStatus   = filters.status   === 'All' || ticket.status   === filters.status
    const matchPriority = filters.priority === 'All' || ticket.priority === filters.priority
    const matchSearch   = !filters.search  ||
      ticket.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      ticket.id.toLowerCase().includes(filters.search.toLowerCase())
    return matchStatus && matchPriority && matchSearch
  })
}
