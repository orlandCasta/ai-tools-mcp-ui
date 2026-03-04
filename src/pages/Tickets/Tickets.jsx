import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Search, SlidersHorizontal, Plus, ChevronLeft, ChevronRight } from 'lucide-react'
import { setFilter, setPage } from '../../store/slices/ticketsSlice'
import { applyFilters } from '../../utils/helpers'
import TicketTable from '../../components/TicketTable/TicketTable'
import Badge from '../../components/Badge/Badge'

const statusOptions   = ['All', 'Open', 'In Progress', 'Closed', 'Blocked']
const priorityOptions = ['All', 'Low', 'Medium', 'High', 'Critical']

export default function Tickets() {
  const dispatch    = useDispatch()
  const [params]    = useSearchParams()
  const { list, filters, currentPage, itemsPerPage } = useSelector(s => s.tickets)

  // Pick up ?q= from URL (from navbar search)
  useEffect(() => {
    const q = params.get('q')
    if (q) dispatch(setFilter({ key: 'search', value: q }))
  }, [])

  const filtered  = applyFilters(list, filters)
  const total     = filtered.length
  const pageCount = Math.ceil(total / itemsPerPage)
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const statusCounts = statusOptions.slice(1).reduce((acc, s) => {
    acc[s] = list.filter(t => t.status === s).length
    return acc
  }, {})

  return (
    <div className="p-6 space-y-5 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tickets</h1>
          <p className="text-slate-500 text-sm mt-1">
            {total} ticket{total !== 1 ? 's' : ''} found
            {filters.status !== 'All' && ` · ${filters.status}`}
            {filters.priority !== 'All' && ` · ${filters.priority} priority`}
          </p>
        </div>
        <Link
          to="/create"
          className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-colors shadow-sm"
        >
          <Plus size={16} />
          Create Ticket
        </Link>
      </div>

      {/* Quick status filter pills */}
      <div className="flex gap-2 flex-wrap">
        {statusOptions.map(s => (
          <button
            key={s}
            onClick={() => dispatch(setFilter({ key: 'status', value: s }))}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              filters.status === s
                ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            {s}
            {s !== 'All' && (
              <span className={`ml-1.5 ${filters.status === s ? 'text-primary-200' : 'text-slate-400'}`}>
                {statusCounts[s]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={filters.search}
            onChange={e => dispatch(setFilter({ key: 'search', value: e.target.value }))}
            placeholder="Search by title or ID…"
            className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent placeholder-slate-400 transition-all"
          />
        </div>

        {/* Priority filter */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} className="text-slate-400" />
          <select
            value={filters.priority}
            onChange={e => dispatch(setFilter({ key: 'priority', value: e.target.value }))}
            className="text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-700 transition-all"
          >
            {priorityOptions.map(p => (
              <option key={p}>{p === 'All' ? 'All Priorities' : p}</option>
            ))}
          </select>
        </div>

        {/* Clear filters */}
        {(filters.status !== 'All' || filters.priority !== 'All' || filters.search) && (
          <button
            onClick={() => {
              dispatch(setFilter({ key: 'status',   value: 'All' }))
              dispatch(setFilter({ key: 'priority', value: 'All' }))
              dispatch(setFilter({ key: 'search',   value: ''    }))
            }}
            className="text-xs text-slate-500 hover:text-slate-700 underline transition-colors"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Table */}
      <TicketTable tickets={paginated} />

      {/* Pagination */}
      {pageCount > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-slate-500">
            Showing {(currentPage - 1) * itemsPerPage + 1}–{Math.min(currentPage * itemsPerPage, total)} of {total}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => dispatch(setPage(currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => dispatch(setPage(p))}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                  p === currentPage
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => dispatch(setPage(currentPage + 1))}
              disabled={currentPage === pageCount}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
