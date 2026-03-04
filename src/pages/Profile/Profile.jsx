import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  Mail, Briefcase, Calendar, Ticket, CheckCircle2,
  Clock, AlertCircle, ArrowRight, User,
} from 'lucide-react'

const STATUS_CONFIG = {
  'Open':        { color: 'bg-blue-100 text-blue-700',       dot: 'bg-blue-500'     },
  'In Progress': { color: 'bg-amber-100 text-amber-700',     dot: 'bg-amber-500'    },
  'Closed':      { color: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500'  },
  'Blocked':     { color: 'bg-red-100 text-red-700',         dot: 'bg-red-500'      },
}

const PRIORITY_COLOR = {
  Critical: 'text-red-600',
  High:     'text-orange-600',
  Medium:   'text-amber-600',
  Low:      'text-slate-500',
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
        <p className="text-sm text-slate-500">{label}</p>
      </div>
    </div>
  )
}

export default function Profile() {
  const user    = useSelector(s => s.user.currentUser)
  const tickets = useSelector(s => s.tickets.list)

  const myTickets  = tickets.filter(t => t.assignee?.id === user?.id)
  const open       = myTickets.filter(t => t.status === 'Open').length
  const inProgress = myTickets.filter(t => t.status === 'In Progress').length
  const closed     = myTickets.filter(t => t.status === 'Closed').length
  const blocked    = myTickets.filter(t => t.status === 'Blocked').length

  const recent = [...myTickets]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5)

  function formatDate(iso) {
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric',
    })
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">

      {/* ── Profile header ── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-primary-600 to-primary-400" />

        <div className="px-6 pb-6">
          <div className="-mt-12 mb-4 flex items-end justify-between">
            <div className="w-24 h-24 rounded-2xl bg-primary-700 border-4 border-white shadow-lg flex items-center justify-center">
              <span className="text-white text-2xl font-bold">{user?.avatar}</span>
            </div>
            <span className="mb-1 inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium rounded-full bg-primary-50 text-primary-700 border border-primary-200">
              <User size={13} />
              {user?.role}
            </span>
          </div>

          <h1 className="text-2xl font-bold text-slate-800">{user?.name}</h1>
          <p className="text-slate-500 text-sm mt-0.5">{user?.email}</p>

          <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <Mail size={14} className="text-slate-400" />
              {user?.email}
            </span>
            <span className="flex items-center gap-1.5">
              <Briefcase size={14} className="text-slate-400" />
              {user?.role}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-slate-400" />
              Member since Jan 2024
            </span>
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={Ticket}       label="Open"        value={open}       color="bg-blue-50 text-blue-600"       />
        <StatCard icon={Clock}        label="In Progress"  value={inProgress} color="bg-amber-50 text-amber-600"    />
        <StatCard icon={CheckCircle2} label="Closed"      value={closed}     color="bg-emerald-50 text-emerald-600" />
        <StatCard icon={AlertCircle}  label="Blocked"     value={blocked}    color="bg-red-50 text-red-600"         />
      </div>

      {/* ── Assigned tickets ── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-800">Assigned Tickets</h2>
          <Link
            to="/tickets"
            className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1 transition-colors"
          >
            View all <ArrowRight size={13} />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="px-6 py-10 text-center text-slate-400 text-sm">
            No tickets assigned yet.
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recent.map(ticket => {
              const sc = STATUS_CONFIG[ticket.status] ?? { color: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400' }
              return (
                <li key={ticket.id}>
                  <Link
                    to={`/tickets/${ticket.id}`}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors group"
                  >
                    <span className="text-xs font-mono text-slate-400 w-16 flex-shrink-0">{ticket.id}</span>
                    <span className="flex-1 text-sm text-slate-700 font-medium line-clamp-1 group-hover:text-slate-900">
                      {ticket.title}
                    </span>
                    <span className={`text-xs font-medium flex-shrink-0 ${PRIORITY_COLOR[ticket.priority] ?? ''}`}>
                      {ticket.priority}
                    </span>
                    <span className={`flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${sc.color}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                      {ticket.status}
                    </span>
                    <span className="text-xs text-slate-400 flex-shrink-0 hidden sm:block">
                      {formatDate(ticket.updatedAt)}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </div>

    </div>
  )
}
