import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  Ticket, CheckCircle2, Clock, AlertCircle, TrendingUp,
  ArrowRight, Activity, BarChart3, ShieldAlert,
} from 'lucide-react'
import Badge from '../../components/Badge/Badge'
import { getStatsFromTickets, formatDistanceToNow } from '../../utils/helpers'

function StatCard({ icon: Icon, label, value, color, trend }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-card-hover transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
          <Icon size={20} className="text-white" />
        </div>
        {trend !== undefined && (
          <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
            <TrendingUp size={11} />
            {trend}%
          </span>
        )}
      </div>
      <p className="text-3xl font-bold text-slate-800 mb-1">{value}</p>
      <p className="text-sm font-medium text-slate-500">{label}</p>
    </div>
  )
}

function MiniBarChart({ data }) {
  const max = Math.max(...data.map(d => d.value), 1)
  return (
    <div className="flex items-end gap-2 h-24">
      {data.map((d, i) => (
        <div key={i} className="flex flex-col items-center gap-1 flex-1">
          <div className="w-full rounded-t-md bg-primary-500 opacity-80 transition-all duration-500"
            style={{ height: `${(d.value / max) * 80}px`, minHeight: 4 }}
          />
          <span className="text-xs text-slate-400">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const tickets = useSelector(s => s.tickets.list)
  const user    = useSelector(s => s.user.currentUser)
  const stats   = getStatsFromTickets(tickets)

  const recentTickets = [...tickets]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5)

  const myTickets = tickets.filter(t => t.assignee?.id === user?.id)

  const chartData = [
    { label: 'Mon', value: 4 },
    { label: 'Tue', value: 7 },
    { label: 'Wed', value: 5 },
    { label: 'Thu', value: 9 },
    { label: 'Fri', value: 6 },
    { label: 'Sat', value: 2 },
    { label: 'Sun', value: 3 },
  ]

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Good morning, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Here's what's happening in your projects today.
          </p>
        </div>
        <Link
          to="/create"
          className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-colors shadow-sm"
        >
          + New Ticket
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Ticket}       label="Total Tickets"  value={stats.total}      color="bg-primary-600"  trend={12} />
        <StatCard icon={AlertCircle}  label="Open"           value={stats.open}       color="bg-blue-500"     />
        <StatCard icon={Clock}        label="In Progress"    value={stats.inProgress} color="bg-amber-500"    />
        <StatCard icon={CheckCircle2} label="Closed"         value={stats.closed}     color="bg-emerald-500"  trend={8} />
      </div>

      {/* Middle row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-slate-800">Ticket Activity</h2>
              <p className="text-xs text-slate-400 mt-0.5">Tickets created this week</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-full">
              <TrendingUp size={12} />
              +18% vs last week
            </div>
          </div>
          <MiniBarChart data={chartData} />
          <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-3 gap-4 text-center">
            {[
              { label: 'Avg Resolution', value: '2.4d' },
              { label: 'This Week',      value: '36'   },
              { label: 'Satisfaction',   value: '94%'  },
            ].map(m => (
              <div key={m.label}>
                <p className="text-lg font-bold text-slate-800">{m.value}</p>
                <p className="text-xs text-slate-400">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* My tickets */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-800">My Tickets</h2>
            <span className="text-xs font-medium px-2 py-0.5 bg-primary-100 text-primary-700 rounded-full">
              {myTickets.length}
            </span>
          </div>
          <div className="space-y-3">
            {myTickets.slice(0, 4).map(ticket => (
              <Link
                key={ticket.id}
                to={`/tickets/${ticket.id}`}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
              >
                <div className="mt-0.5">
                  <Badge type="status" value={ticket.status} size="sm" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700 truncate group-hover:text-primary-700 transition-colors">
                    {ticket.title}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{ticket.id}</p>
                </div>
              </Link>
            ))}
            {myTickets.length === 0 && (
              <p className="text-sm text-slate-400 text-center py-6">No assigned tickets</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Activity size={18} className="text-primary-600" />
            <h2 className="text-base font-semibold text-slate-800">Recent Activity</h2>
          </div>
          <Link
            to="/tickets"
            className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="space-y-1">
          {recentTickets.map((ticket, i) => (
            <Link
              key={ticket.id}
              to={`/tickets/${ticket.id}`}
              className="flex items-center gap-4 px-3 py-3 rounded-lg hover:bg-slate-50 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                {ticket.status === 'Closed'     && <CheckCircle2 size={15} className="text-emerald-500" />}
                {ticket.status === 'Blocked'    && <ShieldAlert   size={15} className="text-red-500" />}
                {ticket.status === 'In Progress'&& <Clock         size={15} className="text-amber-500" />}
                {ticket.status === 'Open'       && <AlertCircle   size={15} className="text-blue-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">{ticket.id}</span>
                  <p className="text-sm font-medium text-slate-700 truncate group-hover:text-primary-700 transition-colors">
                    {ticket.title}
                  </p>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Updated {formatDistanceToNow(ticket.updatedAt)}
                  {ticket.assignee && ` · ${ticket.assignee.name}`}
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
                <Badge type="status"   value={ticket.status}   size="sm" />
                <Badge type="priority" value={ticket.priority} size="sm" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
